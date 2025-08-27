import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Manrope } from "next/font/google"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { LoadingProvider } from "@/components/providers/loading-provider"
import { GlobalLoading } from "@/components/loading"
import { AuthProvider, TokenRefreshProvider } from "@/components/auth"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Animal Lookup - Khám phá thế giới động vật",
  description: "Trang web tra cứu thông tin động vật dành cho Gen Z",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${geist.variable} ${manrope.variable} antialiased`} suppressHydrationWarning>
      <body className="font-serif">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <TokenRefreshProvider>
              <LoadingProvider>
                <GlobalLoading />
                {children}
              </LoadingProvider>
            </TokenRefreshProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
