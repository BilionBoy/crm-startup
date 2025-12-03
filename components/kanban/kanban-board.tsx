"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Column } from "./column"
import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"

interface Task {
  id: string
  title: string
  description?: string
  priority: "low" | "medium" | "high" | "urgent"
  columnId: string
  assignee?: { id: string; name: string; avatar?: string }
  dueDate?: string
  commentCount?: number
}

interface BoardState {
  [columnId: string]: Task[]
}

interface KanbanBoardProps {
  initialData?: BoardState
}

const defaultBoardState: BoardState = {
  "col-1": [
    {
      id: "task-1",
      title: "Implementar autenticação",
      description: "Usar NextAuth + Supabase",
      priority: "high",
      columnId: "col-1",
      commentCount: 2,
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      assignee: { id: "u1", name: "João Silva", avatar: "https://i.pravatar.cc/150?img=1" },
    },
    {
      id: "task-2",
      title: "Design do Dashboard",
      priority: "medium",
      columnId: "col-1",
      assignee: { id: "u2", name: "Maria Santos", avatar: "https://i.pravatar.cc/150?img=2" },
    },
  ],
  "col-2": [
    {
      id: "task-3",
      title: "Kanban com drag & drop",
      priority: "urgent",
      columnId: "col-2",
      commentCount: 5,
      assignee: { id: "u1", name: "João Silva", avatar: "https://i.pravatar.cc/150?img=1" },
    },
  ],
  "col-3": [
    {
      id: "task-4",
      title: "Code review e testes",
      priority: "medium",
      columnId: "col-3",
      assignee: { id: "u3", name: "Pedro Costa", avatar: "https://i.pravatar.cc/150?img=3" },
    },
  ],
  "col-4": [
    {
      id: "task-5",
      title: "Deploy em Vercel",
      priority: "high",
      columnId: "col-4",
      commentCount: 1,
      assignee: { id: "u1", name: "João Silva", avatar: "https://i.pravatar.cc/150?img=1" },
    },
  ],
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ initialData = defaultBoardState }) => {
  const [boardState, setBoardState] = useState<BoardState>(initialData)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem("kanban-board", JSON.stringify(boardState))
  }, [boardState])

  const handleAddTask = (columnId: string, title: string) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      priority: "medium",
      columnId,
    }
    setBoardState((prev) => ({
      ...prev,
      [columnId]: [...(prev[columnId] || []), newTask],
    }))
  }

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
    setIsModalOpen(true)
  }

  const handleTaskUpdate = (updatedTask: Task) => {
    setBoardState((prev) => ({
      ...prev,
      [updatedTask.columnId]: (prev[updatedTask.columnId] || []).map((t) =>
        t.id === updatedTask.id ? updatedTask : t,
      ),
    }))
    setSelectedTask(updatedTask)
  }

  const columns = [
    { id: "col-1", title: "Para Fazer", wipLimit: 5 },
    { id: "col-2", title: "Em Progresso", wipLimit: 3 },
    { id: "col-3", title: "Em Revisão", wipLimit: 4 },
    { id: "col-4", title: "Concluído" },
  ]

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-4 pr-4">
        {columns.map((column) => (
          <Column
            key={column.id}
            id={column.id}
            title={column.title}
            tasks={boardState[column.id] || []}
            wipLimit={column.wipLimit}
            onAddTask={handleAddTask}
            onTaskClick={handleTaskClick}
          />
        ))}
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setSelectedTask(null)
          }}
          title="Detalhes da Tarefa"
          size="md"
          footer={
            <>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                Cancelar
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  handleTaskUpdate(selectedTask)
                  setIsModalOpen(false)
                }}
              >
                Salvar
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Título</label>
              <Input
                value={selectedTask.title}
                onChange={(e) => setSelectedTask({ ...selectedTask, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Descrição</label>
              <textarea
                value={selectedTask.description || ""}
                onChange={(e) => setSelectedTask({ ...selectedTask, description: e.target.value })}
                className="w-full px-4 py-2 border-2 border-border rounded-lg focus:outline-none focus:border-primary transition-colors bg-background text-foreground h-24"
              />
            </div>
            <Select
              label="Prioridade"
              value={selectedTask.priority}
              onChange={(e) =>
                setSelectedTask({
                  ...selectedTask,
                  priority: e.target.value as Task["priority"],
                })
              }
              options={[
                { value: "low", label: "Baixa" },
                { value: "medium", label: "Média" },
                { value: "high", label: "Alta" },
                { value: "urgent", label: "Urgente" },
              ]}
            />
            <Select
              label="Coluna"
              value={selectedTask.columnId}
              onChange={(e) =>
                setSelectedTask({
                  ...selectedTask,
                  columnId: e.target.value,
                })
              }
              options={[
                { value: "col-1", label: "Para Fazer" },
                { value: "col-2", label: "Em Progresso" },
                { value: "col-3", label: "Em Revisão" },
                { value: "col-4", label: "Concluído" },
              ]}
            />
          </div>
        </Modal>
      )}
    </>
  )
}

export { KanbanBoard }
