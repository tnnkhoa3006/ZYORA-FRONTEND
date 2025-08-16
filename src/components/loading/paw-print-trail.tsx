"use client"

import { useEffect, useState } from "react"

interface PawPrint {
  id: number
  x: number
  y: number
  delay: number
}

export function PawPrintTrail() {
  const [pawPrints, setPawPrints] = useState<PawPrint[]>([])

  useEffect(() => {
    // Generate stable paw print positions
    const prints = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: 15 + i * 12 + Math.sin(i) * 8, // More predictable pattern
      y: 20 + Math.cos(i * 0.8) * 25, // Curved trail
      delay: i * 0.4,
    }))
    setPawPrints(prints)
  }, [])

  return (
    <>
      {pawPrints.map((print) => (
        <div
          key={print.id}
          className="absolute w-4 h-4 sm:w-6 sm:h-6 opacity-0 animate-pulse gpu-optimized"
          style={{
            left: `${Math.max(5, Math.min(90, print.x))}%`, // Clamp to safe bounds
            top: `${Math.max(10, Math.min(80, print.y))}%`,
            animationDelay: `${print.delay}s`,
            animationDuration: "2s",
            animationIterationCount: "infinite",
          }}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full fill-primary/40">
            <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM8.5 7C9.6 7 10.5 7.9 10.5 9C10.5 10.1 9.6 11 8.5 11C7.4 11 6.5 10.1 6.5 9C6.5 7.9 7.4 7 8.5 7ZM15.5 7C16.6 7 17.5 7.9 17.5 9C17.5 10.1 16.6 11 15.5 11C14.4 11 13.5 10.1 13.5 9C13.5 7.9 14.4 7 15.5 7ZM12 12C15.3 12 18 14.7 18 18C18 19.1 17.1 20 16 20H8C6.9 20 6 19.1 6 18C6 14.7 8.7 12 12 12Z" />
          </svg>
        </div>
      ))}
    </>
  )
}
