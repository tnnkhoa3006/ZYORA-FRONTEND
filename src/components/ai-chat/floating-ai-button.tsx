"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AIChatPopup } from "./ai-chat-popup"

export function FloatingAIButton() {
  const [isChatOpen, setIsChatOpen] = useState(false)

  const openChat = () => {
    setIsChatOpen(true)
  }

  const closeChat = () => {
    setIsChatOpen(false)
  }

  return (
    <>
      {/* Floating AI Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <Button
          onClick={openChat}
          size="lg"
          className="rounded-full w-16 h-16 shadow-2xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 hover:scale-110"
        >
          <div className="flex flex-col items-center gap-1">
            {/* Zyora Paw Print Icon */}
            <div className="relative">
              <svg
                width="24"
                height="24"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
              >
                {/* Main paw pad */}
                <ellipse cx="16" cy="20" rx="6" ry="4" fill="currentColor" />
                {/* Toe pads */}
                <circle cx="10" cy="12" r="2.5" fill="currentColor" />
                <circle cx="16" cy="10" r="2.5" fill="currentColor" />
                <circle cx="22" cy="12" r="2.5" fill="currentColor" />
                <circle cx="16" cy="14" r="2" fill="currentColor" />
                {/* Decorative leaves */}
                <path
                  d="M26 8c0-2 1-3 3-3s3 1 3 3-1 3-3 3c-1 0-2-1-3-3z"
                  fill="currentColor"
                  className="opacity-80"
                />
                <path
                  d="M2 6c0-1.5 0.5-2.5 2-2.5s2 1 2 2.5-0.5 2.5-2 2.5-2-1-2-2.5z"
                  fill="currentColor"
                  className="opacity-80"
                />
              </svg>
            </div>
          </div>
        </Button>
        
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-black text-white text-sm rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          Chat với Zyora AI về động vật
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black"></div>
        </div>
      </div>

      {/* AI Chat Popup */}
      <AIChatPopup isOpen={isChatOpen} onClose={closeChat} />
    </>
  )
}
