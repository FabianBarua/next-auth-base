import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth/get-session"
import { getSiteConfig } from "@/lib/site-config"

export const dynamic = "force-dynamic"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()
  if (!user || user.role !== "admin") redirect("/")
  const site = await getSiteConfig()

  return (
    <div>
      <aside>{site.name}</aside>
      <main>{children}</main>
    </div>
  )
}
