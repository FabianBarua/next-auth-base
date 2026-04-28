import { getCurrentUser } from "@/lib/auth/get-session"

export default async function DashboardPage() {
  const user = await getCurrentUser()

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Bienvenido, {user?.name ?? "Admin"}.</p>
    </div>
  )
}
