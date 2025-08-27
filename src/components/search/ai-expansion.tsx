"use client"

import { useState, useEffect, useRef } from "react"
import { Send, Bot, User, Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { aiService } from "@/services"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

interface AIExpansionProps {
  animalName: string
  animalSummary: string
}

export function AIExpansion({ animalName, animalSummary }: AIExpansionProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const [sessionId, setSessionId] = useState<string | null>(null)

  const callExpandAPI = async (question?: string) => {
    try {
      const response = await aiService.expandAnimalInfo({
        title: animalName,
        text: animalSummary,
        question,
        sessionId: sessionId || undefined,
      })

      if (response.success && response.data) {
        return response.data.answer || "Không có thông tin mở rộng"
      } else {
        throw new Error(response.error || "Mở rộng thông tin thất bại")
      }
    } catch (error) {
      console.error("Error calling expand API:", error)
      throw error
    }
  }

  // Initialize session ID
  useEffect(() => {
    if (!sessionId) {
      setSessionId(aiService.generateSessionId())
    }
  }, [sessionId])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    const getInitialResponse = async () => {
      try {
        const response = await callExpandAPI()
        const initialMessage: Message = {
          id: "1",
          type: "ai",
          content: response,
          timestamp: new Date(),
        }
        setMessages([initialMessage])
        setError(null)
      } catch (error) {
        setError("Không thể kết nối với Zyora AI. Vui lòng thử lại sau.")
        const fallbackMessage: Message = {
          id: "1",
          type: "ai",
          content: `Xin chào! Tôi là Zyora AI chuyên gia về ${animalName}. Tôi có thể cung cấp thêm thông tin chi tiết về đặc điểm sinh học, môi trường sống, tình trạng bảo tồn và những sự thật thú vị. Bạn muốn biết gì về ${animalName}?`,
          timestamp: new Date(),
        }
        setMessages([fallbackMessage])
      } finally {
        setInitialLoading(false)
      }
    }

    getInitialResponse()
  }, [animalName, animalSummary, sessionId])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentQuestion = inputValue
    setInputValue("")
    setLoading(true)
    setError(null)

    try {
      const response = await callExpandAPI(currentQuestion)

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: response,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: "Xin lỗi, tôi không thể trả lời câu hỏi này lúc này. Vui lòng thử lại sau.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
      setError("Có lỗi xảy ra khi xử lý câu hỏi")
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([])
    setError(null)
    // Get initial response again
    setInitialLoading(true)
    setTimeout(() => {
      getInitialResponse()
    }, 100)
  }

  const getInitialResponse = async () => {
    try {
      const response = await callExpandAPI()
      const initialMessage: Message = {
        id: "1",
        type: "ai",
        content: response,
        timestamp: new Date(),
      }
      setMessages([initialMessage])
      setError(null)
    } catch (error) {
      setError("Không thể kết nối với Zyora AI. Vui lòng thử lại sau.")
      const fallbackMessage: Message = {
        id: "1",
        type: "ai",
        content: `Xin chào! Tôi là Zyora AI chuyên gia về ${animalName}. Tôi có thể cung cấp thêm thông tin chi tiết về đặc điểm sinh học, môi trường sống, tình trạng bảo tồn và những sự thật thú vị. Bạn muốn biết gì về ${animalName}?`,
        timestamp: new Date(),
      }
      setMessages([fallbackMessage])
    } finally {
      setInitialLoading(false)
    }
  }

  if (initialLoading) {
    return (
      <Card className="w-full">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Sparkles className="w-5 h-5 text-primary" />
            Zyora AI Expansion
            <Badge variant="secondary">Đang tải...</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Zyora AI Expansion
            <Badge variant="default">Bật</Badge>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={clearChat}>
              <X className="w-4 h-4" />
              Xóa chat
            </Button>
          </div>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Hỏi Zyora AI về {animalName} để có thông tin chi tiết hơn
        </p>
        {error && (
          <Badge variant="destructive" className="w-fit">
            {error}
          </Badge>
        )}
      </CardHeader>

      <CardContent className="p-0">
        {/* Messages Container with Scroll */}
        <div 
          ref={messagesContainerRef}
          className="px-6 pb-4 space-y-4 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40 transition-all duration-200"
        >
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex gap-3 max-w-[85%] ${message.type === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === "user" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-accent text-accent-foreground"
                  }`}
                >
                  {message.type === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div
                  className={`rounded-lg p-3 ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line break-words">{message.content}</p>
                  <p className="text-xs opacity-70 mt-2">
                    {message.timestamp.toLocaleTimeString('vi-VN', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-muted text-foreground rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t p-4 bg-background">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={`Hỏi Zyora AI về ${animalName}...`}
              disabled={loading}
              className="flex-1"
            />
            <Button type="submit" disabled={loading || !inputValue.trim()} size="sm">
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2">
            Nhấn Enter để gửi, Shift+Enter để xuống dòng
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
