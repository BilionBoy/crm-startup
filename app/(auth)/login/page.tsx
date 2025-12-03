"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      router.push("/dashboard")
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="text-center pb-8">
            <h1 className="text-4xl font-bold text-primary mb-2">CRM</h1>
            <p className="text-muted-foreground">Bem-vindo de volta</p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Email" type="email" placeholder="seu@email.com" defaultValue="joao@factory.com" required />
              <Input label="Senha" type="password" placeholder="••••••••" defaultValue="password123" required />

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border border-slate-200" />
                  <span className="text-foreground">Lembrar de mim</span>
                </label>
                <Link href="/forgot-password" className="text-primary hover:underline">
                  Esqueceu a senha?
                </Link>
              </div>

              <Button type="submit" variant="default" className="w-full" size="lg">
                {isLoading ? "Entrando..." : "Entrar"}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-200 text-center">
              <p className="text-muted-foreground">
                Não tem conta?{" "}
                <Link href="/signup" className="text-primary hover:underline font-medium">
                  Criar agora
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
