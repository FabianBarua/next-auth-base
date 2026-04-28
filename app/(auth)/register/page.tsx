"use client"

import { useActionState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Icon } from "@iconify/react"
import {
  Button,
  Card,
  Input,
  Label,
  Separator,
  Spinner,
  TextField,
  toast,
} from "@heroui/react"
import { register } from "@/lib/auth/actions/register"
import { googleSignIn } from "@/lib/auth/actions/google-sign-in"

type State = { error?: string; loginHint?: boolean; success?: boolean; redirect?: string }

function registerAction(_prev: State, formData: FormData) {
  return register(formData)
}

export default function RegisterPage() {
  const [state, action, pending] = useActionState<State, FormData>(registerAction, {})
  const router = useRouter()
  const lastError = useRef<string | undefined>(undefined)
  const lastSuccess = useRef<boolean>(false)

  useEffect(() => {
    if (state?.error && state.error !== lastError.current) {
      lastError.current = state.error
      toast.danger(state.error)
    }
    if (state?.success && !lastSuccess.current) {
      lastSuccess.current = true
      toast.success("Conta criada com sucesso!")
    }
    if (state?.success && state?.redirect) {
      router.push(state.redirect)
    }
  }, [state, router])

  return (
    <Card className="w-full max-w-sm" variant="default">
      <Card.Header className="items-center text-center">
        <Card.Title>
          <h1 className="text-xl font-bold">Crear conta</h1>
        </Card.Title>
        <Card.Description>Crea tu cuenta para acceder a la plataforma</Card.Description>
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
            <p className="text-danger text-sm">
              {state.error}{" "}
              {state.loginHint && (
                <Link href="/login" className="font-medium underline">
                  Fazer login
                </Link>
              )}
            </p>
          )}
          {state?.success && (
            <p className="text-success text-sm">
              Conta criada!{" "}
              <Link href="/login" className="font-medium underline">
                Fazer login
              </Link>
            </p>
          )}
          <TextField name="name" type="text" isRequired>
            <Label>Nome</Label>
            <Input placeholder="Seu nome" variant="secondary" />
          </TextField>
          <TextField name="email" type="email" isRequired>
            <Label>Email</Label>
            <Input placeholder="seu@email.com" variant="secondary" />
          </TextField>
          <TextField name="password" type="password" isRequired>
            <Label>Senha</Label>
            <Input placeholder="Mínimo 8 caracteres" variant="secondary" />
          </TextField>
          <Button type="submit" fullWidth isPending={pending}>
            {pending ? (
              <>
                <Spinner color="current" size="sm" />
                Criando...
              </>
            ) : (
              "Criar conta"
            )}
          </Button>
        </form>
      </Card.Content>
      <Card.Footer className="justify-center text-sm text-muted">
        <p>
          Já tem conta?{" "}
          <Link href="/login" className="font-medium text-accent hover:underline">
            Fazer login
          </Link>
        </p>
      </Card.Footer>
    </Card>
  )
}
