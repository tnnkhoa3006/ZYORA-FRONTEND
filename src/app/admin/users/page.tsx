import { AdminProtection } from "@/components/admin/admin-protection"
import { UserManagement } from "@/components/admin/user-management"

export default function AdminUsersPage() {
  return (
    <AdminProtection>
      <UserManagement />
    </AdminProtection>
  )
}
