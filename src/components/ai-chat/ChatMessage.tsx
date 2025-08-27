import { ChatMessage as ChatMessageType } from '@/types'
import { User, Bot } from 'lucide-react'

interface ChatMessageProps {
  message: ChatMessageType
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-lg px-3 py-2 flex items-start gap-2 ${
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted text-foreground'
        }`}
      >
        {!isUser && (
          <div className="flex-shrink-0 mt-0.5">
            <Bot className="w-4 h-4 text-primary" />
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <p className="text-sm leading-relaxed whitespace-pre-line break-words">
            {message.content}
          </p>
          <p className="text-xs opacity-70 mt-1">
            {message.timestamp.toLocaleTimeString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
        
        {isUser && (
          <div className="flex-shrink-0 mt-0.5">
            <User className="w-4 h-4" />
          </div>
        )}
      </div>
    </div>
  )
}
