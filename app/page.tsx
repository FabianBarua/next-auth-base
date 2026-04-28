import Link from "next/link"
import { Card, Kbd } from "@heroui/react"
import { buttonVariants } from "@heroui/styles"
import { ThemeSwitch } from "@/components/theme-switch"
import { getCurrentUser } from "@/lib/auth/get-session"
import { logout } from "@/lib/auth/actions/logout"

export default async function Page() {
  const user = await getCurrentUser()
  const isAdmin = user?.role === "admin"
  const homeHref = isAdmin ? "/dashboard" : "/"

  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex items-center justify-between border-b border-border/60 px-6 py-4">
        <span className="text-base font-bold tracking-tight">Interbras</span>
        <div className="flex items-center gap-2">
          <ThemeSwitch />
          {user ? (
            <>
              {isAdmin && (
                <Link href="/dashboard" className={buttonVariants({ variant: "tertiary", size: "sm" })}>
                  Dashboard
                </Link>
              )}
              <form action={logout}>
                <button type="submit" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                  Sair
                </button>
              </form>
            </>
          ) : (
            <Link href="/login" className={buttonVariants({ variant: "tertiary", size: "sm" })}>
              Entrar
            </Link>
          )}
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center p-6">
        <Card className="w-full max-w-lg" variant="default">
          <Card.Header>
            <Card.Title>Project ready!</Card.Title>
            <Card.Description>
              {user
                ? `Hola, ${user.name ?? user.email}. Tu base Next.js + HeroUI v3 está lista.`
                : "Tu base Next.js + HeroUI v3 está lista. Comienza añadiendo componentes y páginas."}
            </Card.Description>
          </Card.Header>
          <Card.Content className="flex flex-col gap-3">
            <p className="text-sm text-muted">
              Pulsa <Kbd>D</Kbd> para alternar entre modo claro y oscuro.
            </p>
          </Card.Content>
          <Card.Footer className="flex gap-2">
            {user ? (
              <Link href={homeHref} className={buttonVariants({ variant: "primary" })}>
                {isAdmin ? "Ir al dashboard" : "Continuar"}
              </Link>
            ) : (
              <>
                <Link href="/login" className={buttonVariants({ variant: "primary" })}>
                  Ir al login
                </Link>
                <Link href="/register" className={buttonVariants({ variant: "secondary" })}>
                  Crear cuenta
                </Link>
              </>
            )}
          </Card.Footer>
        </Card>
      </main>
    </div>
  )
}
