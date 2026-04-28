import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowUpRightFromSquare, ArrowRightFromSquare } from "@gravity-ui/icons"
import { Avatar, Separator } from "@heroui/react"
import { getCurrentUser } from "@/lib/auth/get-session"
import { logout } from "@/lib/auth/actions/logout"
import { getSiteConfig } from "@/lib/site-config"
import { SidebarNav } from "@/components/dashboard/sidebar-nav"
import { MobileNav } from "@/components/dashboard/mobile-nav"
import { ThemeSwitch } from "@/components/theme-switch"

export const dynamic = "force-dynamic"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()
  if (!user || user.role !== "admin") redirect("/")
  const site = await getSiteConfig()
  const initial = site.name.charAt(0).toUpperCase()

  return (
    <div className="flex h-svh overflow-hidden bg-background text-foreground">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border/60 bg-surface md:flex">
        <div className="flex h-14 shrink-0 items-center border-b border-border/60 px-5">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-base font-bold tracking-tight"
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-accent text-xs font-black text-accent-foreground">
              {initial}
            </span>
            {site.name}
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto">
          <SidebarNav />
        </div>

        <div className="shrink-0 border-t border-border/60 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-md bg-default/40 px-3 py-2">
            <Avatar className="size-8">
              <Avatar.Fallback className="bg-accent/10 text-accent text-xs font-bold">
                {user?.name?.charAt(0)?.toUpperCase() ?? "A"}
              </Avatar.Fallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user?.name}</p>
              <p className="truncate text-xs text-muted">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-1 text-xs text-muted">
            <Link
              href="/"
              className="flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <ArrowUpRightFromSquare className="size-3" />
              Ver sitio
            </Link>
            <Separator orientation="vertical" className="h-3" />
            <form action={logout}>
              <button
                type="submit"
                className="flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <ArrowRightFromSquare className="size-3" />
                Sair
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border/60 bg-surface px-4 md:px-6">
          <MobileNav siteName={site.name} />
          <div className="flex flex-1 items-center gap-3 md:hidden">
            <span className="flex size-7 items-center justify-center rounded-lg bg-accent text-xs font-black text-accent-foreground">
              {initial}
            </span>
            <span className="text-sm font-medium">{site.name}</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ThemeSwitch />
            <Avatar className="size-8 hidden md:flex">
              <Avatar.Fallback className="bg-accent/10 text-accent text-xs font-bold">
                {user?.name?.charAt(0)?.toUpperCase() ?? "A"}
              </Avatar.Fallback>
            </Avatar>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
