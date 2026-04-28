"use client"

import { useState } from "react"
import Link from "next/link"
import { Bars } from "@gravity-ui/icons"
import { Button, Drawer } from "@heroui/react"
import { SidebarNav } from "./sidebar-nav"

export function MobileNav({ siteName }: { siteName: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Drawer>
      <Button
        isIconOnly
        variant="ghost"
        size="sm"
        aria-label="Abrir menu"
        className="md:hidden"
        onPress={() => setIsOpen(true)}
      >
        <Bars />
      </Button>
      <Drawer.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
        <Drawer.Content placement="left">
          <Drawer.Dialog className="w-64">
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>
                <Link
                  href="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="text-base font-bold tracking-tight"
                >
                  {siteName}{" "}
                  <span className="text-xs font-normal text-muted">Admin</span>
                </Link>
              </Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body className="p-0">
              <SidebarNav onNavigate={() => setIsOpen(false)} />
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  )
}
