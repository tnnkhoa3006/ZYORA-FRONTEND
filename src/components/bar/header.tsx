"use client"

import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo/logo"
import { ThemeToggle } from "@/components/toggle/theme-toggle"
import { NavigationLink } from "@/components/link/navigation-link"
import { useAuth } from "@/components/auth"
import { User, Shield } from "lucide-react"

export function Header() {
  const { user, isLoading } = useAuth()
  const isAdmin = user && user.roles && (user.roles.includes("admin") || user.roles.includes("ADMIN"))

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <NavigationLink href="/" className="hover:opacity-80 transition-opacity">
          <Logo />
        </NavigationLink>

        <nav className="hidden md:flex items-center gap-6">
          <NavigationLink href="/explore" className="text-foreground hover:text-primary transition-colors">
            Khám phá
          </NavigationLink>
          <NavigationLink href="/categories" className="text-foreground hover:text-primary transition-colors">
            Danh mục
          </NavigationLink>
          <NavigationLink href="/about" className="text-foreground hover:text-primary transition-colors">
            Giới thiệu
          </NavigationLink>
          {isAdmin && (
            <NavigationLink href="/admin" className="text-accent hover:text-accent/80 transition-colors font-medium">
              <Shield className="h-4 w-4 mr-1 inline" />
              Quản trị
            </NavigationLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {isLoading ? (
            <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></div>
          ) : user ? (
            // Authenticated user UI
            <div className="flex items-center gap-3">
              {isAdmin && (
                <NavigationLink href="/admin" className="md:hidden">
                  <Button variant="outline" size="sm">
                    <Shield className="h-4 w-4" />
                  </Button>
                </NavigationLink>
              )}
              <NavigationLink
                href="/profile"
                className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
              >
                {user.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.avatar}
                    alt="Avatar"
                    className="h-8 w-8 rounded-full object-cover border border-primary"
                  />
                ) : (
                  <User className="h-8 w-8 rounded-full bg-muted p-1 text-primary" />
                )}
                <span className="text-foreground font-medium">{user.username}</span>
              </NavigationLink>
            </div>
          ) : (
            // Unauthenticated user UI
            <>
              <NavigationLink href="/login">
                <Button variant="ghost" className="text-foreground hover:text-primary">
                  Đăng nhập
                </Button>
              </NavigationLink>
              <NavigationLink href="/register">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Đăng ký</Button>
              </NavigationLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
