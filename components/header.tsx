"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, Search, X, ShoppingCart, User, LogOut, Mail } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { CartSidebar } from "@/components/cart-sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"

const MENU: { nome: string; href: string; soTelaLarga?: boolean }[] = [
  { nome: "Cursos online", href: "/cursos" },
  { nome: "Presenciais", href: "/cursos-presenciais" },
  { nome: "Turmas do mês", href: "/cursos-mensais" },
  { nome: "eBooks", href: "/ebooks" },
  { nome: "Aulas gratuitas", href: "/lives" },
  { nome: "Quem somos", href: "/quem-somos", soTelaLarga: true },
  { nome: "Contato", href: "/contato", soTelaLarga: true },
]

/** Formulário comum, sem JavaScript: envia para /cursos?q=, que já lê a busca da URL. */
function BuscaCursos({ className }: { className?: string }) {
  return (
    <form action="/cursos" role="search" className={cn("relative", className)}>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-primary"
        aria-hidden="true"
      />
      <input
        type="search"
        name="q"
        aria-label="Buscar cursos"
        placeholder="Qual curso você procura?"
        className="h-11 w-full rounded-lg border border-input bg-background pl-11 pr-3 text-base outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-ring/40"
      />
    </form>
  )
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const { state } = useCart()
  const { user, logout } = useAuth()

  useEffect(() => {
    async function checkAdmin() {
      if (!user) {
        setIsAdmin(false)
        return
      }

      const supabase = createClient()
      const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

      setIsAdmin(profile?.role === "admin")
    }

    checkAdmin()
  }, [user])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false)
      }
    }

    if (isUserMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isUserMenuOpen])

  const handleLogout = async () => {
    setIsUserMenuOpen(false)
    await logout()
    window.location.href = "/"
  }

  const getUserInitials = () => {
    if (!user?.name) return "U"
    const names = user.name.split(" ")
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase()
    }
    return user.name[0].toUpperCase()
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background">
        <div className="container mx-auto flex h-[4.5rem] items-center gap-4 px-4 lg:gap-6">
          <Link href="/" className="shrink-0">
            <Image
              src="/images/uneac-logo.jpg"
              alt="UNEAC, página inicial"
              width={150}
              height={80}
              className="h-12 w-auto max-w-none"
              priority
            />
          </Link>

          <BuscaCursos className="hidden min-w-0 max-w-md flex-1 md:block" />

          <nav aria-label="Principal" className="hidden shrink-0 items-center gap-5 xl:flex">
            {MENU.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap text-[0.9375rem] font-medium transition-colors hover:text-primary",
                  item.soTelaLarga && "hidden 2xl:block",
                )}
              >
                {item.nome}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden shrink-0 items-center gap-2 md:flex">
            {user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                      {getUserInitials()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{user.name.split(" ")[0]}</span>
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-popover border rounded-md shadow-lg z-[100] animate-in fade-in-0 zoom-in-95">
                    <div className="py-1">
                      <Link
                        href="/minha-conta"
                        className="block px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors flex items-center"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User className="mr-2 h-4 w-4" />
                        Minha Conta
                      </Link>
                      {isAdmin && (
                        <>
                          <Link
                            href="/admin/pedidos"
                            className="block px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors flex items-center"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Gerenciar Pedidos
                          </Link>
                          <Link
                            href="/admin/leads"
                            className="block px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors flex items-center"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <Mail className="mr-2 h-4 w-4" />
                            Gerenciar Leads
                          </Link>
                        </>
                      )}
                      <div className="border-t my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors flex items-center"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Sair
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/login">Entrar</Link>
                </Button>
              </>
            )}

            <Button
              variant="outline"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center space-x-2"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Carrinho</span>
              {state.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                  {state.itemCount}
                </span>
              )}
            </Button>

          </div>

          <Button
            variant="ghost"
            size="icon"
            className="ml-auto xl:hidden md:ml-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {isMenuOpen && (
          <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t bg-background xl:hidden">
            <nav className="container mx-auto px-4 py-4 space-y-4">
              <BuscaCursos className="md:hidden" />
              {MENU.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-1.5 text-lg font-semibold hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.nome}
                </Link>
              ))}

              <div className="space-y-3 border-t pt-4 md:hidden">
                {user ? (
                  <>
                    <div className="flex items-center space-x-3 px-3 py-2 bg-accent/10 rounded-md">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {getUserInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <Button variant="outline" asChild className="w-full bg-transparent">
                      <Link href="/minha-conta" onClick={() => setIsMenuOpen(false)}>
                        <User className="mr-2 h-4 w-4" />
                        Minha Conta
                      </Link>
                    </Button>
                    {isAdmin && (
                      <>
                        <Button variant="outline" asChild className="w-full bg-transparent">
                          <Link href="/admin/pedidos" onClick={() => setIsMenuOpen(false)}>
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Gerenciar Pedidos
                          </Link>
                        </Button>
                        <Button variant="outline" asChild className="w-full bg-transparent">
                          <Link href="/admin/leads" onClick={() => setIsMenuOpen(false)}>
                            <Mail className="mr-2 h-4 w-4" />
                            Gerenciar Leads
                          </Link>
                        </Button>
                      </>
                    )}
                    <Button
                      variant="outline"
                      onClick={() => {
                        handleLogout()
                        setIsMenuOpen(false)
                      }}
                      className="w-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Sair
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" asChild className="w-full bg-transparent">
                      <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                        Entrar
                      </Link>
                    </Button>
                    <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      <Link href="/cadastro" onClick={() => setIsMenuOpen(false)}>
                        Cadastre-se
                      </Link>
                    </Button>
                  </>
                )}

                <Button
                  variant="outline"
                  onClick={() => {
                    setIsMenuOpen(false)
                    setIsCartOpen(true)
                  }}
                  className="w-full relative flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Carrinho</span>
                  {state.itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                      {state.itemCount}
                    </span>
                  )}
                </Button>
              </div>

            </nav>
          </div>
        )}
      </header>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
