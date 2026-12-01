"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useRef } from "react"
import { createClient } from "@/lib/supabase/client"
import type { User as SupabaseUser } from "@supabase/supabase-js"

export interface User {
  id: string
  name: string
  email: string
  /** Só existe depois do checkout — quem entra com Google não traz CPF. */
  cpf: string | null
  phone: string | null
}

interface AuthState {
  user: User | null
  isLoading: boolean
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<User | null>
  register: (name: string, email: string, password: string) => Promise<User | null>
  /** Abre o fluxo OAuth do Google. Redireciona a página, então não retorna. */
  signInWithGoogle: (next?: string) => Promise<void>
  /** Completa CPF e telefone no checkout, quando o perfil ainda não tem. */
  updateProfile: (dados: { cpf: string; phone: string }) => Promise<User | null>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<boolean>
  checkEmailExists: (email: string) => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
  })

  const initializedRef = useRef(false)

  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true

    if (typeof window === "undefined") {
      setState({ user: null, isLoading: false })
      return
    }

    const supabase = createClient()
    let mounted = true

    const loadUserProfile = async (supabaseUser: SupabaseUser) => {
      if (!mounted) return

      const { data: profile } = await supabase.from("profiles").select("*").eq("id", supabaseUser.id).single()

      if (!profile || !mounted) {
        setState({ user: null, isLoading: false })
        return
      }

      const user: User = {
        id: supabaseUser.id,
        name: profile.name,
        email: supabaseUser.email!,
        cpf: profile.cpf,
        phone: profile.phone,
      }

      setState({ user, isLoading: false })
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user && mounted) {
        loadUserProfile(session.user)
      } else if (mounted) {
        setState({ user: null, isLoading: false })
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user && mounted) {
        loadUserProfile(session.user)
      } else if (mounted) {
        setState({ user: null, isLoading: false })
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const login = async (email: string, password: string): Promise<User | null> => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const supabase = createClient()

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setState((prev) => ({ ...prev, isLoading: false }))

      if (error.message.includes("Email not confirmed")) {
        throw new Error("EMAIL_NOT_CONFIRMED")
      }

      return null
    }

    if (!data.user) {
      setState((prev) => ({ ...prev, isLoading: false }))
      return null
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", data.user.id)
      .single()

    if (profileError) {
      setState({ user: null, isLoading: false })
      return null
    }

    if (!profile) {
      setState({ user: null, isLoading: false })
      return null
    }

    const user: User = {
      id: data.user.id,
      name: profile.name,
      email: data.user.email!,
      cpf: profile.cpf,
      phone: profile.phone,
    }

    setState({ user, isLoading: false })
    return user
  }

  const register = async (name: string, email: string, password: string): Promise<User | null> => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const supabase = createClient()

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/login`,
        data: { name },
      },
    })

    if (error) {
      setState((prev) => ({ ...prev, isLoading: false }))
      if (error.message.includes("already registered") || error.message.includes("User already registered")) {
        throw new Error("EMAIL_EXISTS")
      }
      throw error
    }

    if (!data.user) {
      setState((prev) => ({ ...prev, isLoading: false }))
      return null
    }

    // Create user object to return
    const user: User = {
      id: data.user.id,
      name: name,
      email: email,
      cpf: null,
      phone: null,
    }

    setState({ user, isLoading: false })
    return user
  }

  /**
   * Entrada com a conta Google.
   *
   * Importante: o OAuth não passa pela tabela auth.one_time_tokens, que é
   * onde está o bug de plataforma do Supabase (coluna expires_at ausente)
   * que derrubou a confirmação de cadastro e a recuperação de senha. Por
   * isso este caminho funciona mesmo enquanto aquele estiver quebrado.
   */
  const signInWithGoogle = async (next = "/minha-conta"): Promise<void> => {
    const supabase = createClient()

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        queryParams: {
          // Garante que a tela de escolha de conta apareça mesmo para quem
          // já está logado no Google com mais de uma conta.
          prompt: "select_account",
        },
      },
    })

    if (error) throw error
    // Em caso de sucesso o navegador já saiu daqui para o Google.
  }

  /**
   * Grava CPF e telefone no perfil. Usado no checkout, que é o momento em
   * que esses dados passam a ser necessários (certificado e nota fiscal).
   */
  const updateProfile = async (dados: { cpf: string; phone: string }): Promise<User | null> => {
    const supabase = createClient()

    const {
      data: { user: supabaseUser },
    } = await supabase.auth.getUser()

    if (!supabaseUser) return null

    const cpfLimpo = dados.cpf.replace(/\D/g, "")

    // profiles.cpf é UNIQUE: avisa antes de deixar o banco estourar.
    const { data: cpfEmUso } = await supabase
      .from("profiles")
      .select("id")
      .eq("cpf", cpfLimpo)
      .neq("id", supabaseUser.id)
      .maybeSingle()

    if (cpfEmUso) throw new Error("CPF_EXISTS")

    const { data: profile, error } = await supabase
      .from("profiles")
      .update({ cpf: cpfLimpo, phone: dados.phone, updated_at: new Date().toISOString() })
      .eq("id", supabaseUser.id)
      .select()
      .single()

    if (error || !profile) throw error ?? new Error("PROFILE_UPDATE_FAILED")

    const user: User = {
      id: supabaseUser.id,
      name: profile.name,
      email: supabaseUser.email!,
      cpf: profile.cpf,
      phone: profile.phone,
    }

    setState({ user, isLoading: false })
    return user
  }

  const logout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    setState({ user: null, isLoading: false })
  }

  const checkEmailExists = async (email: string): Promise<boolean> => {
    return false
  }

  const resetPassword = async (email: string): Promise<boolean> => {
    const supabase = createClient()

    const redirectUrl = `${window.location.origin}/auth/callback?type=recovery`
    console.log("[v0] Reset password redirect URL:", redirectUrl)

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: redirectUrl,
    })

    if (error) {
      console.log("[v0] Reset password error:", error.message, error.status)
      return false
    }

    console.log("[v0] Reset password email sent successfully")
    return true
  }

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        isLoading: state.isLoading,
        login,
        register,
        signInWithGoogle,
        updateProfile,
        logout,
        resetPassword,
        checkEmailExists,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
