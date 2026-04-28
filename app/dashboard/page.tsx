import { Card } from "@heroui/react"
import { getCurrentUser } from "@/lib/auth/get-session"

export default async function DashboardPage() {
  const user = await getCurrentUser()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-muted">Bienvenido, {user?.name ?? "Admin"}.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card variant="default">
          <Card.Header>
            <Card.Title>Visitas</Card.Title>
            <Card.Description>Últimos 30 días</Card.Description>
          </Card.Header>
          <Card.Content>
            <p className="text-3xl font-bold">—</p>
          </Card.Content>
        </Card>

        <Card variant="default">
          <Card.Header>
            <Card.Title>Usuarios</Card.Title>
            <Card.Description>Total registrados</Card.Description>
          </Card.Header>
          <Card.Content>
            <p className="text-3xl font-bold">—</p>
          </Card.Content>
        </Card>

        <Card variant="default">
          <Card.Header>
            <Card.Title>Sesiones</Card.Title>
            <Card.Description>Activas ahora</Card.Description>
          </Card.Header>
          <Card.Content>
            <p className="text-3xl font-bold">—</p>
          </Card.Content>
        </Card>
      </div>
    </div>
  )
}
