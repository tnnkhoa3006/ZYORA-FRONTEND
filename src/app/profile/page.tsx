import { ProfileHeader } from "@/components/profile/profile-header"
import { EditProfileForm } from "@/components/profile/edit-profile-form"
import { LogoutSection } from "@/components/profile/logout-section"
import { BackButton } from "@/components/ui"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back button */}
        <div className="mb-6">
          <BackButton href="/" variant="ghost">
            Về trang chủ
          </BackButton>
        </div>

        <div className="space-y-8">
          <ProfileHeader />
          <EditProfileForm />
          <LogoutSection />
        </div>
      </div>
    </div>
  )
}
