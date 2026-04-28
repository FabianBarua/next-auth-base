"use client"

import { useActionState, useEffect, useRef } from "react"
import Link from "next/link"
import {
  Button,
  Card,
  Input,
  Label,
  Spinner,
  TextField,
  toast,
} from "@heroui/react"
import { forgotPassword } from "@/lib/auth/actions/forgot-password"

type State = { error?: string; success?: boolean }

function forgotAction(_prev: State, formData: FormData) {
  return forgotPassword(formData)
}

export default function ForgotPasswordPage() {
  const [state, action, pending] = useActionState<State, FormData>(forgotAction, {})
  const lastError = useRef<string | undefined>(undefined)
  const lastSuccess = useRef<boolean>(false)

  useEffect(() => {
    if (state?.error && state.error !== lastError.current) {
      lastError.current = state.error
      toast.danger(state.error)
    }
    if (state?.success && !lastSuccess.current) {
      lastSuccess.current = true
      toast.success("Se o email existir, você receberá um link de recuperação.")
    }
  }, [state])

  return (
    <Card className="w-full max-w-sm" variant="default">
      <Card.Header className="items-center text-center">
        <Card.Title>
          <h1 className="text-xl font-bold">Recuperar senha</h1>
        </Card.Title>
        <Card.Description>
          Informe seu email para receber o link de recuperação.
        </Card.Description>
      </Card.Header>
      <Card.Content>
        <form action={action} className="flex flex-col gap-4">
          {state?.error && <p className="text-danger text-sm">{state.error}</p>}
          {state?.success && (
            <p className="text-success text-sm">
              Se o email existir, você receberá um link de recuperação.
            </p>
          )}
          <TextField name="email" type="email" isRequired>
            <Label>Email</Label>
            <Input placeholder="seu@email.com" variant="secondary" />
          </TextField>
          <Button type="submit" fullWidth isPending={pending}>
            {pending ? (
              <>
                <Spinner color="current" size="sm" />
                Enviando...
              </>
            ) : (
              "Enviar"
            )}
          </Button>
        </form>
      </Card.Content>
      <Card.Footer className="justify-center">
        <Link href="/login" className="text-sm text-muted hover:text-foreground">
          Voltar ao login
        </Link>
      </Card.Footer>
    </Card>
  )
}
