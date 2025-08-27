"use client"

import { BackButton } from "./back-button"

interface PageWrapperProps {
  children: React.ReactNode
  showBackButton?: boolean
  backButtonHref?: string
  backButtonText?: string
  backButtonVariant?: "default" | "ghost" | "outline"
  backButtonPosition?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
  className?: string
  containerClassName?: string
}

export function PageWrapper({
  children,
  showBackButton = false,
  backButtonHref,
  backButtonText = "Quay lại",
  backButtonVariant = "ghost",
  backButtonPosition = "top-left",
  className = "",
  containerClassName = ""
}: PageWrapperProps) {
  const positionClasses = {
    "top-left": "absolute top-6 left-6",
    "top-right": "absolute top-6 right-6", 
    "bottom-left": "absolute bottom-6 left-6",
    "bottom-right": "absolute bottom-6 right-6"
  }

  return (
    <div className={`relative min-h-screen ${className}`}>
      {showBackButton && (
        <div className={`${positionClasses[backButtonPosition]} z-20`}>
          <BackButton 
            href={backButtonHref} 
            variant={backButtonVariant}
            className="bg-background/80 backdrop-blur-sm"
          >
            {backButtonText}
          </BackButton>
        </div>
      )}
      
      <div className={containerClassName}>
        {children}
      </div>
    </div>
  )
}
