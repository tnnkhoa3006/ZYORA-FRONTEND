"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Send, Bot, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AnimalSpinner } from "@/components/loading/animal-spinner"
import { searchService } from "@/services"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

interface AIExpansionProps {
  animalName: string
  animalSummary: string // Added animalSummary prop for API calls
}

export function AIExpansion({ animalName, animalSummary }: AIExpansionProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const callExpandAPI = async (question?: string) => {
    try {
      const response = await searchService.expandAnimalInfo({
        title: animalName,
        text: animalSummary,
        question,
      })

      if (response.success && response.data) {
        return response.data
      } else {
        throw new Error(response.message || "Mở rộng thông tin thất bại")
      }
    } catch (error) {
      console.error("Error calling expand API:", error)
      throw error
    }
  }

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
        setError("Không thể kết nối với AI. Vui lòng thử lại sau.")
        const fallbackMessage: Message = {
          id: "1",
          type: "ai",
          content: `Tôi có thể cung cấp thêm thông tin chi tiết về ${animalName}! Bạn có thể hỏi tôi về đặc điểm sinh học, môi trường sống, tình trạng bảo tồn và những sự thật thú vị.`,
          timestamp: new Date(),
        }
        setMessages([fallbackMessage])
      } finally {
        setInitialLoading(false)
      }
    }

    getInitialResponse()
  }, [animalName, animalSummary])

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

  if (initialLoading) {
    return (
      <div className="p-6 bg-muted/30">
        <div className="flex items-center justify-center py-8">
          <AnimalSpinner />
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <Bot className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">AI Assistant</h3>
          {error && <span className="text-sm text-destructive bg-destructive/10 px-2 py-1 rounded">{error}</span>}
        </div>

        {/* Messages */}
        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex gap-3 max-w-[80%] ${message.type === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.type === "user" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
                    }`}
                >
                  {message.type === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div
                  className={`rounded-lg p-3 ${message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-card-foreground border border-border"
                    }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-card text-card-foreground border border-border rounded-lg p-3">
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
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Hỏi AI về động vật này..."
            disabled={loading}
            className="flex-1"
          />
          <Button type="submit" disabled={loading || !inputValue.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
