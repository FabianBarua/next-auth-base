"use client"

import { Suspense, useActionState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { resetPassword } from "@/lib/auth/actions/reset-password"

type State = { error?: string; success?: boolean }

function resetAction(_prev: State, formData: FormData) {
  return resetPassword(formData)
}

function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const token = searchParams.get("token") ?? ""
  const [state, action, pending] = useActionState<State, FormData>(resetAction, {})

  return (
    <div>
      <h1>Nova senha</h1>

      <form action={action}>
        <input type="hidden" name="token" value={token} />
        {state?.error && <p>{state.error}</p>}
        {state?.success && (
          <p>
            Senha alterada! <Link href="/login">Fazer login</Link>
          </p>
        )}
        <div>
          <label htmlFor="password">Nova senha</label>
          <input id="password" name="password" type="password" placeholder="Mínimo 8 caracteres" required />
        </div>
        <button type="submit" disabled={pending}>
          {pending ? "Alterando..." : "Alterar senha"}
        </button>
      </form>
    </div>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  )
}
