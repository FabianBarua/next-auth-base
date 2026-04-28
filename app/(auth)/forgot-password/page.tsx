"use client"

import { useActionState } from "react"
import Link from "next/link"
import { forgotPassword } from "@/lib/auth/actions/forgot-password"

type State = { error?: string; success?: boolean }

function forgotAction(_prev: State, formData: FormData) {
  return forgotPassword(formData)
}

export default function ForgotPasswordPage() {
  const [state, action, pending] = useActionState<State, FormData>(forgotAction, {})

  return (
    <div>
      <h1>Recuperar senha</h1>
      <p>Informe seu email para receber o link de recuperação.</p>

      <form action={action}>
        {state?.error && <p>{state.error}</p>}
        {state?.success && <p>Se o email existir, você receberá um link de recuperação.</p>}
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="seu@email.com" required />
        </div>
        <button type="submit" disabled={pending}>
          {pending ? "Enviando..." : "Enviar"}
        </button>
      </form>

      <p>
        <Link href="/login">Voltar ao login</Link>
      </p>
    </div>
  )
}
