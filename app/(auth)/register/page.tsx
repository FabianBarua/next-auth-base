"use client"

import { useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { register } from "@/lib/auth/actions/register"
import { googleSignIn } from "@/lib/auth/actions/google-sign-in"

type State = { error?: string; loginHint?: boolean; success?: boolean; redirect?: string }

function registerAction(_prev: State, formData: FormData) {
  return register(formData)
}

export default function RegisterPage() {
  const [state, action, pending] = useActionState<State, FormData>(registerAction, {})
  const router = useRouter()

  useEffect(() => {
    if (state?.success && state?.redirect) {
      router.push(state.redirect)
    }
  }, [state, router])

  return (
    <div>
      <h1>Crear conta</h1>

      <form action={googleSignIn}>
        <button type="submit">Continuar con Google</button>
      </form>

      <form action={action}>
        {state?.error && (
          <p>
            {state.error}
            {state.loginHint && <Link href="/login">Fazer login</Link>}
          </p>
        )}
        {state?.success && (
          <p>
            Conta criada! <Link href="/login">Fazer login</Link>
          </p>
        )}
        <div>
          <label htmlFor="name">Nome</label>
          <input id="name" name="name" type="text" placeholder="Seu nome" required />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="seu@email.com" required />
        </div>
        <div>
          <label htmlFor="password">Senha</label>
          <input id="password" name="password" type="password" placeholder="Mínimo 8 caracteres" required />
        </div>
        <button type="submit" disabled={pending}>
          {pending ? "Criando..." : "Criar conta"}
        </button>
      </form>

      <p>
        Já tem conta? <Link href="/login">Fazer login</Link>
      </p>
    </div>
  )
}
