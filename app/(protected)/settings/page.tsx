"use client"

import { useState } from "react"
import { Topbar } from "@/components/layout/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")

  const tabs = [
    { id: "profile", label: "Perfil", icon: "👤" },
    { id: "team", label: "Time", icon: "👥" },
    { id: "preferences", label: "Preferências", icon: "⚙️" },
    { id: "billing", label: "Faturamento", icon: "💳" },
  ]

  return (
    <div className="flex flex-col h-full">
      <Topbar title="Configurações" />

      <div className="p-6 overflow-auto">
        <div className="flex gap-2 mb-6 border-b border-slate-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "profile" && (
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-6">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="text-lg font-bold">JS</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Foto de Perfil</h3>
                    <Button variant="outline" size="sm">
                      Alterar Foto
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input label="Nome Completo" defaultValue="João Silva" />
                <Input label="Email" type="email" defaultValue="joao@factory.com" />
                <Input label="Telefone" defaultValue="+55 11 9999-9999" />
                <div>
                  <label className="block text-sm font-medium mb-2">Cargo</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-background text-foreground">
                    <option>Administrador</option>
                    <option>Gerente</option>
                    <option>Usuário</option>
                  </select>
                </div>
                <div className="flex gap-3 mt-8 pt-8 border-t border-slate-200">
                  <Button variant="outline">Cancelar</Button>
                  <Button variant="default">Salvar Alterações</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "team" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-foreground">Membros do Time</h3>
              <Button variant="default" size="sm">
                + Adicionar Membro
              </Button>
            </div>

            <div className="space-y-3">
              {[
                { name: "João Silva", email: "joao@factory.com", role: "Admin" },
                { name: "Maria Santos", email: "maria@factory.com", role: "Manager" },
                { name: "Pedro Costa", email: "pedro@factory.com", role: "User" },
              ].map((member, idx) => (
                <Card key={idx}>
                  <CardContent className="flex items-center justify-between pt-6">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <select className="px-3 py-2 border border-slate-200 rounded-lg bg-background text-foreground text-sm">
                        <option>{member.role}</option>
                        <option>Admin</option>
                        <option>Manager</option>
                        <option>User</option>
                      </select>
                      <Button variant="destructive" size="sm">
                        Remover
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "preferences" && (
          <div className="max-w-2xl space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Preferências de Notificação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: "Email para tarefas atribuídas", checked: true },
                  { label: "Notificações de comentários", checked: true },
                  { label: "Resumo diário", checked: false },
                  { label: "Alertas de urgência", checked: true },
                ].map((pref, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <label className="text-foreground font-medium">{pref.label}</label>
                    <input type="checkbox" defaultChecked={pref.checked} className="w-4 h-4" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "billing" && (
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Plano Atual</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-primary/10 border-2 border-primary rounded-lg mb-6">
                <p className="text-sm text-muted-foreground">Plano</p>
                <p className="text-2xl font-bold text-foreground">Professional</p>
                <p className="text-sm text-muted-foreground mt-2">R$ 99/mês</p>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                Atualizar Plano
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
