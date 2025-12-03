"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function SignupPage() {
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
            <p className="text-muted-foreground">Criar uma nova conta</p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Nome Completo" placeholder="João Silva" required />
              <Input label="Email" type="email" placeholder="seu@email.com" required />
              <Input label="Empresa" placeholder="Sua Empresa Ltda" required />
              <Input label="Senha" type="password" placeholder="••••••••" required />
              <Input label="Confirmar Senha" type="password" placeholder="••••••••" required />

              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="w-4 h-4 rounded border border-slate-200 mt-1" required />
                <span className="text-muted-foreground">
                  Concordo com os{" "}
                  <Link href="#" className="text-primary hover:underline">
                    Termos de Serviço
                  </Link>
                </span>
              </label>

              <Button type="submit" variant="default" className="w-full" size="lg">
                {isLoading ? "Criando conta..." : "Criar Conta"}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-200 text-center">
              <p className="text-muted-foreground">
                Já tem conta?{" "}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  Entrar aqui
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
