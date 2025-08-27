"use client"

import { useNavigation } from "@/hooks"
import { Button } from "./button"
import { ChevronLeft } from "lucide-react"

interface BackButtonProps {
  href?: string
  className?: string
  variant?: "default" | "ghost" | "outline"
  size?: "sm" | "md" | "lg"
  children?: React.ReactNode
}

export function BackButton({ 
  href, 
  className = "", 
  variant = "ghost",
  size = "sm",
  children = "Quay lại"
}: BackButtonProps) {
  const { goBack, goTo } = useNavigation()

  const handleClick = () => {
    if (href) {
      goTo(href)
    } else {
      goBack()
    }
  }

  return (
    <Button
      variant={variant}
      size={size as "default" | "sm" | "lg" | "icon"}
      onClick={handleClick}
      className={`gap-2 ${className} cursor-pointer`}
    >
      <ChevronLeft className="h-4 w-4" />
      {children}
    </Button>
  )
}
