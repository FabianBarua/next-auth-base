"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Button } from "@heroui/react"
import { Sun, Moon } from "@gravity-ui/icons"

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <Button isIconOnly aria-label="Toggle theme" variant="ghost" size="sm">
        <Sun />
      </Button>
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      isIconOnly
      aria-label={isDark ? "Activar tema claro" : "Activar tema oscuro"}
      variant="ghost"
      size="sm"
      onPress={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <Sun /> : <Moon />}
    </Button>
  )
}
