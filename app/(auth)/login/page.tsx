"use client"

import { useActionState, useEffect, useRef } from "react"
import Link from "next/link"
import { Icon } from "@iconify/react"
import {
  Button,
  Card,
  FieldError,
  Input,
  Label,
  Separator,
  Spinner,
  TextField,
  toast,
} from "@heroui/react"
import { login } from "@/lib/auth/actions/login"
import { googleSignIn } from "@/lib/auth/actions/google-sign-in"

type State = { error?: string; success?: boolean }

function loginAction(_prev: State, formData: FormData) {
  return login(formData)
}

export default function LoginPage() {
  const [state, action, pending] = useActionState<State, FormData>(loginAction, {})
  const lastError = useRef<string | undefined>(undefined)

  useEffect(() => {
    if (state?.error && state.error !== lastError.current) {
      lastError.current = state.error
      toast.danger(state.error)
    }
  }, [state])

  return (
    <Card className="w-full max-w-sm" variant="default">
      <Card.Header className="items-center text-center">
        <Card.Title>
          <h1 className="text-xl font-bold">Entrar</h1>
        </Card.Title>
        <Card.Description>Acessa tu cuenta para continuar</Card.Description>
      </Card.Header>
      <Card.Content className="flex flex-col gap-5">
        <form action={googleSignIn}>
          <Button type="submit" variant="tertiary" fullWidth>
            <Icon icon="devicon:google" />
            Continuar con Google
          </Button>
        </form>

        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted">o</span>
          <Separator className="flex-1" />
        </div>

        <form action={action} className="flex flex-col gap-4">
          {state?.error && (
            <FieldError className="text-danger" data-testid="form-error">
              <p className="text-danger text-sm">{state.error}</p>
            </FieldError>
          )}
          <TextField name="email" type="email" isRequired>
            <Label>Email</Label>
            <Input placeholder="seu@email.com" variant="secondary" />
          </TextField>
          <TextField name="password" type="password" isRequired>
            <Label>Senha</Label>
            <Input placeholder="Sua senha" variant="secondary" />
          </TextField>
          <Button type="submit" fullWidth isPending={pending}>
            {pending ? (
              <>
                <Spinner color="current" size="sm" />
                Entrando...
              </>
            ) : (
              "Entrar"
            )}
          </Button>
        </form>
      </Card.Content>
      <Card.Footer className="flex flex-col items-center gap-2 text-sm text-muted">
        <Link href="/forgot-password" className="hover:text-foreground">
          Esqueceu a senha?
        </Link>
        <p>
          Não tem conta?{" "}
          <Link href="/register" className="font-medium text-accent hover:underline">
            Criar conta
          </Link>
        </p>
      </Card.Footer>
    </Card>
  )
}
