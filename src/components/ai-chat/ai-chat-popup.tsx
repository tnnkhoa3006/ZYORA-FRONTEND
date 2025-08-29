"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Send } from "lucide-react"
import { AIChatPopupProps } from "@/types"
import { useAIChat } from "@/hooks/useAIChat"
import { ChatHeader } from "./ChatHeader"
import { ChatMessage } from "./ChatMessage"

export function AIChatPopup({ isOpen, onClose }: AIChatPopupProps) {
  const {
    messages,
    inputMessage,
    isLoading,
    isMinimized,
    messagesEndRef,
    messagesContainerRef,
    inputRef,
    setInputMessage,
    sendMessage,
    clearChat,
    toggleMinimize,
  } = useAIChat()

  if (!isOpen) return null

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Card className="w-80 shadow-2xl border-2 border-primary/20">
          <ChatHeader
            isMinimized={true}
            onMinimize={toggleMinimize}
            onClose={onClose}
          />
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 
                w-full max-w-md mx-auto
                left-1/2 px-2 -translate-x-1/2 
                sm:right-4 sm:left-auto sm:translate-x-0">
      <Card className="w-full h-[500px] shadow-2xl border-2 border-primary/20 flex flex-col">
        <ChatHeader
          isMinimized={false}
          onMinimize={toggleMinimize}
          onClose={onClose}
        />

        <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
          {/* Messages Container with Scroll */}
          <div
            ref={messagesContainerRef}
            className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40 transition-all duration-200"
          >
            {messages.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                <div className="text-3xl mb-3 flex items-center justify-center">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-primary"
                  >
                    {/* Main paw pad */}
                    <ellipse cx="16" cy="20" rx="6" ry="4" fill="currentColor" className="animate-pulse" />
                    {/* Toe pads */}
                    <circle cx="10" cy="12" r="2.5" fill="currentColor" />
                    <circle cx="16" cy="10" r="2.5" fill="currentColor" />
                    <circle cx="22" cy="12" r="2.5" fill="currentColor" />
                    <circle cx="16" cy="14" r="2" fill="currentColor" />

                    {/* Decorative leaves */}
                    <path
                      d="M26 8c0-2 1-3 3-3s3 1 3 3-1 3-3 3c-1 0-2-1-3-3z"
                      fill="currentColor"
                      className="text-accent opacity-60"
                    />
                    <path
                      d="M2 6c0-1.5 0.5-2.5 2-2.5s2 1 2 2.5-0.5 2.5-2 2.5-2-1-2-2.5z"
                      fill="currentColor"
                      className="text-accent opacity-60"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium mb-2">Xin chào! Tôi là Zyora AI chuyên gia về động vật.</p>
                <p className="text-xs">Hãy hỏi tôi bất kỳ điều gì về các loài động vật!</p>
                <div className="mt-3 space-y-1">
                  <p className="text-xs text-muted-foreground">Ví dụ:</p>
                  <div className="text-xs space-y-1">
                    <p>• Con gì có vú nhưng đẻ trứng?</p>
                    <p>• Động vật nào thông minh nhất?</p>
                  </div>
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                    <span className="text-sm text-muted-foreground">Zyora AI đang suy nghĩ...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t p-3">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    sendMessage()
                  }
                }}
                placeholder="Hỏi Zyora AI về động vật..."
                disabled={isLoading}
                className="flex-1 text-sm"
              />
              <Button
                onClick={sendMessage}
                disabled={isLoading || !inputMessage.trim()}
                size="sm"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-muted-foreground">
                Nhấn Enter để gửi
              </p>
              <Button variant="ghost" size="sm" onClick={clearChat} className="text-xs">
                Xóa chat
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
