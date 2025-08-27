"use client"

import { BackButton } from "./back-button"

interface BackButtonWrapperProps {
  href?: string
  variant?: "default" | "ghost" | "outline"
  size?: "sm" | "md" | "lg"
  children?: React.ReactNode
  className?: string
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}

export function BackButtonWrapper({ 
  href, 
  variant = "ghost",
  size = "sm",
  children = "Quay lại",
  className = "",
  position = "top-left"
}: BackButtonWrapperProps) {
  const positionClasses = {
    "top-left": "absolute top-6 left-6",
    "top-right": "absolute top-6 right-6", 
    "bottom-left": "absolute bottom-6 left-6",
    "bottom-right": "absolute bottom-6 right-6"
  }

  return (
    <div className={`${positionClasses[position]} z-20 ${className}`}>
      <BackButton href={href} variant={variant} size={size}>
        {children}
      </BackButton>
    </div>
  )
}
