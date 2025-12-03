"use client"
import { Topbar } from "@/components/layout/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ReportsPage() {
  const stats = [
    { label: "Tarefas Completadas", value: "124", trend: 15, icon: "✅", color: "bg-green-50" },
    { label: "Taxa de Sucesso", value: "87.3%", trend: 5, icon: "📈", color: "bg-blue-50" },
    { label: "Receita Total", value: "R$ 450K", trend: 22, icon: "💰", color: "bg-purple-50" },
    { label: "Clientes Adquiridos", value: "18", trend: 8, icon: "👥", color: "bg-orange-50" },
  ]

  return (
    <div className="flex flex-col h-full">
      <Topbar
        title="Relatórios"
        actions={
          <Button variant="default" size="sm">
            📊 Exportar
          </Button>
        }
      />

      <div className="p-6 overflow-auto space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Métricas Principais</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <Card key={idx} className={stat.color}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-foreground">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                {stat.trend !== undefined && (
                  <p className={`text-xs mt-2 ${stat.trend > 0 ? "text-green-600" : "text-red-600"}`}>
                    {stat.trend > 0 ? "↑" : "↓"} {Math.abs(stat.trend)}% vs mês anterior
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tarefas por Semana</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
                📊 Gráfico de linhas (implementar com Recharts)
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Distribuição por Prioridade</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
                📈 Gráfico de pizza (implementar com Recharts)
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Performance do Time</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-semibold">Membro</th>
                  <th className="text-left py-3 px-4 font-semibold">Tarefas</th>
                  <th className="text-left py-3 px-4 font-semibold">Completadas</th>
                  <th className="text-left py-3 px-4 font-semibold">Produtividade</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "João Silva", tasks: 28, completed: 24, productivity: "85%" },
                  { name: "Maria Santos", tasks: 22, completed: 20, productivity: "91%" },
                  { name: "Pedro Costa", tasks: 18, completed: 15, productivity: "83%" },
                ].map((member, idx) => (
                  <tr key={idx} className="border-b border-slate-200 hover:bg-muted/50">
                    <td className="py-3 px-4 text-foreground font-medium">{member.name}</td>
                    <td className="py-3 px-4">{member.tasks}</td>
                    <td className="py-3 px-4">{member.completed}</td>
                    <td className="py-3 px-4 font-semibold text-accent">{member.productivity}</td>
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
