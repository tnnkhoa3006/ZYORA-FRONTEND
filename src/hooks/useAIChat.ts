import { useState, useRef, useEffect } from 'react'
import { ChatMessage } from '@/types'
import { aiService } from '@/services'
import { UI_CONSTANTS } from '@/constants'

export function useAIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isMinimized, setIsMinimized] = useState(false)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Initialize session ID
  useEffect(() => {
    if (!sessionId) {
      setSessionId(aiService.generateSessionId())
    }
  }, [sessionId])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (!isMinimized && messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
    }
  }, [messages, isMinimized])

  // Focus input when popup opens
  useEffect(() => {
    if (!isMinimized) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 100)
    }
  }, [isMinimized])

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage.trim(),
      timestamp: new Date(),
    }

    setMessages((prev: ChatMessage[]) => [...prev, userMessage])
    setInputMessage("")
    setIsLoading(true)

    try {
      const response = await aiService.chatWithAI({
        message: inputMessage.trim(),
        sessionId: sessionId || undefined,
      })

      if (response.success && response.data) {
        const aiMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.data.answer,
          timestamp: new Date(),
        }

        setMessages((prev: ChatMessage[]) => [...prev, aiMessage])
        
        // Update session ID if it's new
        if (response.data.sessionId && !sessionId) {
          setSessionId(response.data.sessionId)
        }
      } else {
        // Handle error
        const errorMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `Xin lỗi, tôi không thể trả lời câu hỏi này. ${response.error || ''}`,
          timestamp: new Date(),
        }
        setMessages((prev: ChatMessage[]) => [...prev, errorMessage])
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Xin lỗi, đã xảy ra lỗi khi kết nối với AI. Vui lòng thử lại.",
        timestamp: new Date(),
      }
      setMessages((prev: ChatMessage[]) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const clearChat = () => {
    setMessages([])
    if (sessionId) {
      aiService.clearContext(sessionId)
      setSessionId(aiService.generateSessionId())
    }
  }

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized)
  }

  const isValidMessage = (message: string) => {
    return message.trim().length > 0 && message.length <= UI_CONSTANTS.MAX_MESSAGE_LENGTH
  }

  return {
    // State
    messages,
    inputMessage,
    isLoading,
    sessionId,
    isMinimized,
    
    // Refs
    messagesEndRef,
    messagesContainerRef,
    inputRef,
    
    // Actions
    setInputMessage,
    sendMessage,
    handleKeyPress,
    clearChat,
    toggleMinimize,
    isValidMessage,
  }
}
