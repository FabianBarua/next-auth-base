import Link from "next/link"
import { getSiteConfig } from "@/lib/site-config"
import { ThemeSwitch } from "@/components/theme-switch"

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const site = await getSiteConfig()

  return (
    <div className="flex min-h-svh min-w-dvw flex-col items-center px-4 py-10">
      <div className="flex w-full max-w-3xl items-center justify-between">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-foreground"
        >
          {site.name}
        </Link>
        <ThemeSwitch />
      </div>
      <div className="flex flex-1 w-full items-center justify-center">
        {children}
      </div>
    </div>
  )
}
