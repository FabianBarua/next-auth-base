"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { SquareDashed, Gear } from "@gravity-ui/icons"
import type { ComponentType, SVGProps } from "react"

type NavItem = {
  href: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  exact?: boolean
}

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: SquareDashed, exact: true },
  { href: "/dashboard/settings", label: "Configurações", icon: Gear },
]

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  function isActive(href: string, exact?: boolean) {
    if (exact || href === "/dashboard") return pathname === href
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <nav className="flex flex-col gap-1 p-3">
      <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted/80">
        Geral
      </p>
      {navItems.map((item) => {
        const active = isActive(item.href, item.exact)
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={
              active
                ? "flex items-center gap-3 rounded-md bg-accent/10 px-3 py-2 text-sm font-medium text-accent"
                : "flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-default hover:text-foreground"
            }
          >
            <item.icon className="size-4 shrink-0" />
            <span className="flex-1">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
