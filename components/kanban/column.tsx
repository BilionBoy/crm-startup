"use client"

import type React from "react"
import { useState } from "react"
import { TaskCard } from "./task-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Task {
  id: string
  title: string
  description?: string
  priority: "low" | "medium" | "high" | "urgent"
  assignee?: { id: string; name: string; avatar?: string }
  dueDate?: string
  commentCount?: number
}

interface ColumnProps {
  id: string
  title: string
  tasks: Task[]
  wipLimit?: number
  onAddTask?: (columnId: string, title: string) => void
  onTaskClick?: (task: Task) => void
}

const Column: React.FC<ColumnProps> = ({ id, title, tasks, wipLimit, onAddTask, onTaskClick }) => {
  const [isAdding, setIsAdding] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState("")

  const handleAddTask = () => {
    if (newTaskTitle.trim() && onAddTask) {
      onAddTask(id, newTaskTitle)
      setNewTaskTitle("")
      setIsAdding(false)
    }
  }

  const isWipExceeded = wipLimit && tasks.length > wipLimit

  return (
    <div className="kanban-column">
      {/* Header */}
      <div className="mb-4">
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className={`text-xs mt-1 ${isWipExceeded ? "text-destructive font-bold" : "text-muted-foreground"}`}>
          {tasks.length}
          {wipLimit ? ` / ${wipLimit}` : ""} tarefas
        </p>
      </div>

      {/* Task List */}
      <div className="space-y-2 mb-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} {...task} onClick={() => onTaskClick?.(task)} />
        ))}
      </div>

      {/* Add Task Section */}
      {!isAdding ? (
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          onClick={() => setIsAdding(true)}
          className="text-muted-foreground hover:bg-card"
        >
          + Adicionar tarefa
        </Button>
      ) : (
        <div className="space-y-2">
          <Input
            autoFocus
            placeholder="Título da tarefa..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddTask()
              if (e.key === "Escape") setIsAdding(false)
            }}
          />
          <div className="flex gap-2">
            <Button size="sm" variant="primary" onClick={handleAddTask} fullWidth>
              Adicionar
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setIsAdding(false)} fullWidth>
              Cancelar
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export { Column }
