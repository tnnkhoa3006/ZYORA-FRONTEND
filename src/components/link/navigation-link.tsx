"use client"

import Link from "next/link"
import { useLoading } from "@/components/providers/loading-provider"
import type { ReactNode } from "react"

interface NavigationLinkProps {
  href: string
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function NavigationLink({ href, children, className, onClick }: NavigationLinkProps) {
  const { setLoading } = useLoading()

  const handleClick = () => {
    setLoading(true)
    onClick?.()
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  )
}
