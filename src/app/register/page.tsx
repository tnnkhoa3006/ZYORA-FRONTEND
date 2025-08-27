import { RegisterForm } from "@/components/auth"
import { PageWrapper } from "@/components/ui"

export default function RegisterPage() {
  return (
    <PageWrapper 
      showBackButton 
      backButtonHref="/" 
      backButtonText="Về trang chủ"
      backButtonVariant="outline"
      className="bg-gradient-to-br from-background via-card to-secondary"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-accent/5 rounded-full blur-lg animate-bounce"></div>
      </div>

      {/* Main register container */}
      <div className="flex items-center justify-center p-4">
        <div className="relative z-10 w-full max-w-md">
          <RegisterForm />
        </div>
      </div>
    </PageWrapper>
  )
}
