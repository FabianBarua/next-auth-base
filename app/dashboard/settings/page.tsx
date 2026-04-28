import { Card, Switch } from "@heroui/react"
import { getCurrentUser } from "@/lib/auth/get-session"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

export default async function SettingsPage() {
  const user = await getCurrentUser()
  if (!user || user.role !== "admin") redirect("/")

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Configurações</h1>
        <p className="text-sm text-muted">
          Ajustes generales del sitio y de tu cuenta.
        </p>
      </header>

      <Card variant="default">
        <Card.Header>
          <Card.Title>Cuenta</Card.Title>
          <Card.Description>Información básica del usuario actual.</Card.Description>
        </Card.Header>
        <Card.Content className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-wide text-muted">Nombre</span>
            <span className="text-sm font-medium">{user.name ?? "—"}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-wide text-muted">Email</span>
            <span className="text-sm font-medium">{user.email}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-wide text-muted">Rol</span>
            <span className="text-sm font-medium capitalize">{user.role}</span>
          </div>
        </Card.Content>
      </Card>

      <Card variant="default">
        <Card.Header>
          <Card.Title>Preferencias</Card.Title>
          <Card.Description>
            Estos ajustes son locales — pulsa <kbd className="rounded bg-default/40 px-1 text-xs">D</kbd> en cualquier
            página para alternar tema.
          </Card.Description>
        </Card.Header>
        <Card.Content className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-sm font-medium">Notificaciones por email</span>
              <span className="text-xs text-muted">Próximamente.</span>
            </div>
            <Switch isDisabled>
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
            </Switch>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-sm font-medium">Modo compacto</span>
              <span className="text-xs text-muted">Próximamente.</span>
            </div>
            <Switch isDisabled>
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
            </Switch>
          </div>
        </Card.Content>
      </Card>
    </div>
  )
}
