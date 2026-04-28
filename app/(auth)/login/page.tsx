"use client"

import { useActionState } from "react"
import Link from "next/link"
import { login } from "@/lib/auth/actions/login"
import { googleSignIn } from "@/lib/auth/actions/google-sign-in"

type State = { error?: string; success?: boolean }

function loginAction(_prev: State, formData: FormData) {
  return login(formData)
}

export default function LoginPage() {
  const [state, action, pending] = useActionState<State, FormData>(loginAction, {})

  return (
    <div>
      <h1>Entrar</h1>

      <form action={googleSignIn}>
        <button type="submit">Continuar con Google</button>
      </form>

      <form action={action}>
        {state?.error && <p>{state.error}</p>}
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="seu@email.com" required />
        </div>
        <div>
          <label htmlFor="password">Senha</label>
          <input id="password" name="password" type="password" placeholder="Sua senha" required />
        </div>
        <button type="submit" disabled={pending}>
          {pending ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <div>
        <Link href="/forgot-password">Esqueceu a senha?</Link>
        <p>
          Não tem conta? <Link href="/register">Criar conta</Link>
        </p>
      </div>
    </div>
  )
}
