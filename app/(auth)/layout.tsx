import Link from "next/link"
import { getSiteConfig } from "@/lib/site-config"

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const site = await getSiteConfig()

  return (
    <div>
      <Link href="/">{site.name}</Link>
      {children}
    </div>
  )
}
