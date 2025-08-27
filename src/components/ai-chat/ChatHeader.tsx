import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CardHeader, CardTitle } from "@/components/ui/card"
import { X, Minimize2, Maximize2 } from "lucide-react"
import { ZyoraIcon } from "@/components/icons/ZyoraIcon"

interface ChatHeaderProps {
  isMinimized: boolean
  onMinimize: () => void
  onClose: () => void
}

export function ChatHeader({ isMinimized, onMinimize, onClose }: ChatHeaderProps) {
  return (
    <CardHeader className="flex-shrink-0 pb-3 bg-gradient-to-r from-primary/10 to-accent/10">
      <CardTitle className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ZyoraIcon size={isMinimized ? 16 : 20} />
          <span>{isMinimized ? 'Zyora AI' : 'Zyora AI Assistant'}</span>
          <Badge variant="default" className="text-xs">Bật</Badge>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={onMinimize}>
            {isMinimized ? (
              <Maximize2 className="w-4 h-4" />
            ) : (
              <Minimize2 className="w-4 h-4" />
            )}
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardTitle>
      {!isMinimized && (
        <p className="text-sm text-muted-foreground">
          Hỏi AI về bất kỳ loài động vật nào
        </p>
      )}
    </CardHeader>
  )
}
