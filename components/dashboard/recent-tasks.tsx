"use client"

import type React from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"

interface Task {
  id: string
  title: string
  assignee: { name: string; avatar?: string }
  priority: "low" | "medium" | "high" | "urgent"
  dueDate: string
}

interface RecentTasksProps {
  tasks?: Task[]
}

const RecentTasks: React.FC<RecentTasksProps> = ({
  tasks = [
    {
      id: "1",
      title: "Implementar autenticação",
      assignee: { name: "João Silva", avatar: "https://i.pravatar.cc/150?img=1" },
      priority: "high",
      dueDate: "2025-12-05",
    },
    {
      id: "2",
      title: "Design do Dashboard",
      assignee: { name: "Maria Santos", avatar: "https://i.pravatar.cc/150?img=2" },
      priority: "medium",
      dueDate: "2025-12-06",
    },
    {
      id: "3",
      title: "API de tarefas",
      assignee: { name: "Pedro Costa", avatar: "https://i.pravatar.cc/150?img=3" },
      priority: "urgent",
      dueDate: "2025-12-04",
    },
  ],
}) => {
  const priorityColors = {
    low: "neutral",
    medium: "info",
    high: "warning",
    urgent: "danger",
  } as const

  return (
    <Card>
      <h3 className="text-lg font-bold text-foreground mb-4">Tarefas Recentes</h3>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 flex-1">
              <Avatar name={task.assignee.name} src={task.assignee.avatar} size="sm" />
              <div className="flex-1">
                <p className="font-medium text-foreground text-sm">{task.title}</p>
                <p className="text-xs text-muted-foreground">{task.assignee.name}</p>
              </div>
            </div>
            <Badge variant={priorityColors[task.priority]} size="sm">
              {task.priority}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}

export { RecentTasks }
