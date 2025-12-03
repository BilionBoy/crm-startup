"use client"
import { Topbar } from "@/components/layout/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const stats = [
    { label: "Tarefas Ativas", value: "24", trend: 12, icon: "📝", color: "bg-blue-50" },
    { label: "Revenue", value: "R$ 128.5K", trend: -8, icon: "💰", color: "bg-green-50" },
    { label: "Clientes Ativos", value: "18", trend: 5, icon: "👥", color: "bg-orange-50" },
    { label: "Taxa de Conversão", value: "32.5%", trend: 3, icon: "📈", color: "bg-purple-50" },
  ]

  const recentTasks = [
    {
      id: "1",
      title: "Implementar autenticação",
      assignee: { name: "João Silva" },
      priority: "high",
    },
    {
      id: "2",
      title: "Design do Dashboard",
      assignee: { name: "Maria Santos" },
      priority: "medium",
    },
    {
      id: "3",
      title: "API de tarefas",
      assignee: { name: "Pedro Costa" },
      priority: "urgent",
    },
  ]

  return (
    <div className="flex flex-col h-full">
      <Topbar
        title="Dashboard"
        actions={
          <Button variant="default" size="sm">
            + Criar Tarefa
          </Button>
        }
      />

      <div className="p-6 overflow-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Bem-vindo, João! 👋</h2>
          <p className="text-muted-foreground mt-1">Aqui está um resumo do seu trabalho em progresso</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <Card key={idx} className={stat.color}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-foreground">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    {stat.trend !== undefined && (
                      <p className={`text-xs mt-2 ${stat.trend > 0 ? "text-green-600" : "text-red-600"}`}>
                        {stat.trend > 0 ? "↑" : "↓"} {Math.abs(stat.trend)}% vs mês anterior
                      </p>
                    )}
                  </div>
                  <div className="text-3xl opacity-40">{stat.icon}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Tarefas Recentes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{task.assignee.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-sm">{task.title}</p>
                        <p className="text-xs text-muted-foreground">{task.assignee.name}</p>
                      </div>
                    </div>
                    <Badge variant={task.priority === "urgent" ? "destructive" : "default"}>{task.priority}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Atividade do Time</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { user: "João Silva", action: "Concluiu tarefa", time: "10 min atrás" },
                { user: "Maria Santos", action: "Comentou em", time: "25 min atrás" },
                { user: "Pedro Costa", action: "Criou novo deal", time: "1h atrás" },
              ].map((activity, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-xs font-bold" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{activity.user}</p>
                    <p className="text-xs text-muted-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
