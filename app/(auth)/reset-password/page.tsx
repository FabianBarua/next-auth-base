"use client"

import { Suspense, useActionState, useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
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
import { resetPassword } from "@/lib/auth/actions/reset-password"

type State = { error?: string; success?: boolean }

function resetAction(_prev: State, formData: FormData) {
  return resetPassword(formData)
}

function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const token = searchParams.get("token") ?? ""
  const [state, action, pending] = useActionState<State, FormData>(resetAction, {})
  const lastError = useRef<string | undefined>(undefined)
  const lastSuccess = useRef<boolean>(false)

  useEffect(() => {
    if (state?.error && state.error !== lastError.current) {
      lastError.current = state.error
      toast.danger(state.error)
    }
    if (state?.success && !lastSuccess.current) {
      lastSuccess.current = true
      toast.success("Senha alterada com sucesso!")
    }
  }, [state])

  return (
    <Card className="w-full max-w-sm" variant="default">
      <Card.Header className="items-center text-center">
        <Card.Title>
          <h1 className="text-xl font-bold">Nova senha</h1>
        </Card.Title>
        <Card.Description>Define una nueva contraseña para tu cuenta</Card.Description>
      </Card.Header>
      <Card.Content>
        <form action={action} className="flex flex-col gap-4">
          <input type="hidden" name="token" value={token} />
          {state?.error && <p className="text-danger text-sm">{state.error}</p>}
          {state?.success && (
            <p className="text-success text-sm">
              Senha alterada!{" "}
              <Link href="/login" className="font-medium underline">
                Fazer login
              </Link>
            </p>
          )}
          <TextField name="password" type="password" isRequired>
            <Label>Nova senha</Label>
            <Input placeholder="Mínimo 8 caracteres" variant="secondary" />
          </TextField>
          <Button type="submit" fullWidth isPending={pending}>
            {pending ? (
              <>
                <Spinner color="current" size="sm" />
                Alterando...
              </>
            ) : (
              "Alterar senha"
            )}
          </Button>
        </form>
      </Card.Content>
    </Card>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  )
}
