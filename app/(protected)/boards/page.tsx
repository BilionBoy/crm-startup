"use client"

import { useState } from "react"
import { Topbar } from "@/components/layout/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/modal"

interface Task {
  id: string
  title: string
  description?: string
  priority: "low" | "medium" | "high" | "urgent"
  columnId: string
  assignee?: { name: string }
  dueDate?: string
  commentCount?: number
}

interface Column {
  id: string
  title: string
  wipLimit?: number
}

export default function BoardsPage() {
  const [boardState, setBoardState] = useState<Record<string, Task[]>>({
    "col-1": [
      {
        id: "task-1",
        title: "Implementar autenticação",
        description: "Usar NextAuth + Supabase",
        priority: "high",
        columnId: "col-1",
        commentCount: 2,
        assignee: { name: "João Silva" },
      },
      {
        id: "task-2",
        title: "Design do Dashboard",
        priority: "medium",
        columnId: "col-1",
        assignee: { name: "Maria Santos" },
      },
    ],
    "col-2": [
      {
        id: "task-3",
        title: "Kanban com drag & drop",
        priority: "urgent",
        columnId: "col-2",
        commentCount: 5,
        assignee: { name: "João Silva" },
      },
    ],
    "col-3": [
      {
        id: "task-4",
        title: "Code review e testes",
        priority: "medium",
        columnId: "col-3",
        assignee: { name: "Pedro Costa" },
      },
    ],
    "col-4": [
      {
        id: "task-5",
        title: "Deploy em Vercel",
        priority: "high",
        columnId: "col-4",
        commentCount: 1,
        assignee: { name: "João Silva" },
      },
    ],
  })

  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const columns: Column[] = [
    { id: "col-1", title: "Para Fazer", wipLimit: 5 },
    { id: "col-2", title: "Em Progresso", wipLimit: 3 },
    { id: "col-3", title: "Em Revisão", wipLimit: 4 },
    { id: "col-4", title: "Concluído" },
  ]

  const priorityColors = {
    low: "outline",
    medium: "secondary",
    high: "default",
    urgent: "destructive",
  } as const

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
    setIsModalOpen(true)
  }

  return (
    <div className="flex flex-col h-full">
      <Topbar
        title="Boards"
        actions={
          <Button variant="default" size="sm">
            + Novo Board
          </Button>
        }
      />

      <div className="p-6 overflow-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">Sprint 1 - Desenvolvimento</h2>
          <p className="text-muted-foreground text-sm">Tarefas do sprint atual</p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => {
            const tasks = boardState[column.id] || []
            const isWipExceeded = column.wipLimit && tasks.length > column.wipLimit

            return (
              <Card key={column.id} className="w-80 flex-shrink-0 bg-muted">
                <CardHeader className="pb-3">
                  <div>
                    <CardTitle className="text-base">{column.title}</CardTitle>
                    <p
                      className={`text-xs mt-2 ${isWipExceeded ? "text-destructive font-bold" : "text-muted-foreground"}`}
                    >
                      {tasks.length}
                      {column.wipLimit ? ` / ${column.wipLimit}` : ""} tarefas
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => handleTaskClick(task)}
                      className="bg-card rounded-lg p-3 cursor-pointer hover:shadow-md transition-all border border-slate-200"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant={priorityColors[task.priority]} className="text-xs">
                          {task.priority}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-foreground text-sm line-clamp-2 mb-2">{task.title}</h4>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                        {task.assignee ? (
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">{task.assignee.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        ) : (
                          <div className="w-6 h-6 bg-muted rounded-full" />
                        )}
                        {task.commentCount && task.commentCount > 0 && (
                          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                            💬 {task.commentCount}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="w-full">
                    + Adicionar tarefa
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalhes da Tarefa</DialogTitle>
          </DialogHeader>
          {selectedTask && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Título</label>
                <Input value={selectedTask.title} readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Descrição</label>
                <textarea
                  value={selectedTask.description || ""}
                  readOnly
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg bg-background text-foreground h-24"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Prioridade</label>
                <select className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-background text-foreground text-sm">
                  <option value="low">Baixa</option>
                  <option value="medium">Média</option>
                  <option value="high" selected={selectedTask.priority === "high"}>
                    Alta
                  </option>
                  <option value="urgent" selected={selectedTask.priority === "urgent"}>
                    Urgente
                  </option>
                </select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="default" onClick={() => setIsModalOpen(false)}>
              Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
