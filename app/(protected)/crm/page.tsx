"use client"

import { useState } from "react"
import { Topbar } from "@/components/layout/topbar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function CRMPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const clients = [
    {
      id: 1,
      name: "Tech Corp Inc",
      email: "contact@techcorp.com",
      phone: "+55 11 9999-9999",
      company: "Tech Corp",
      deals: 2,
      revenue: "R$ 150K",
      stage: "active",
    },
    {
      id: 2,
      name: "Digital Solutions",
      email: "info@digitalsol.com",
      phone: "+55 21 8888-8888",
      company: "Digital Solutions",
      deals: 1,
      revenue: "R$ 50K",
      stage: "prospect",
    },
    {
      id: 3,
      name: "Enterprise Systems",
      email: "contact@enterprise.com",
      phone: "+55 31 7777-7777",
      company: "Enterprise Systems",
      deals: 4,
      revenue: "R$ 500K",
      stage: "active",
    },
  ]

  const stageVariants = {
    active: "default",
    prospect: "secondary",
    closed: "destructive",
  } as const

  return (
    <div className="flex flex-col h-full">
      <Topbar
        title="CRM"
        actions={
          <Button variant="default" size="sm">
            + Novo Cliente
          </Button>
        }
      />

      <div className="p-6 overflow-auto">
        <div className="mb-6 flex gap-4">
          <Input
            placeholder="Buscar clientes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
          <Button variant="outline" size="sm">
            Filtros
          </Button>
        </div>

        <Card className="overflow-x-auto">
          <CardHeader className="pb-2">
            <h3 className="text-lg font-bold">Clientes</h3>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Empresa</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Deals</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Revenue</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Ações</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client.id} className="border-b border-slate-200 hover:bg-muted/50 transition-colors">
                    <td className="py-4 px-4">
                      <p className="font-medium text-foreground">{client.name}</p>
                      <p className="text-xs text-muted-foreground">{client.company}</p>
                    </td>
                    <td className="py-4 px-4 text-sm text-foreground">{client.email}</td>
                    <td className="py-4 px-4">
                      <Badge variant="secondary" className="text-xs">
                        {client.deals} deals
                      </Badge>
                    </td>
                    <td className="py-4 px-4 font-semibold text-foreground">{client.revenue}</td>
                    <td className="py-4 px-4">
                      <Badge variant={stageVariants[client.stage as keyof typeof stageVariants]} className="text-xs">
                        {client.stage}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <Button variant="ghost" size="sm">
                        Ver
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
