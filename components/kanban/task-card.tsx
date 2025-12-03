"use client"

import type React from "react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { daysUntilDue } from "@/lib/utils"

interface TaskCardProps {
  id: string
  title: string
  description?: string
  priority: "low" | "medium" | "high" | "urgent"
  assignee?: { id: string; name: string; avatar?: string }
  dueDate?: string
  commentCount?: number
  onClick?: () => void
}

const priorityColors = {
  low: "outline",
  medium: "secondary",
  high: "default",
  urgent: "destructive",
} as const

const TaskCard: React.FC<TaskCardProps> = ({
  id,
  title,
  description,
  priority,
  assignee,
  dueDate,
  commentCount = 0,
  onClick,
}) => {
  const days = dueDate ? daysUntilDue(dueDate) : null
  const isDuesoon = days !== null && days < 3

  return (
    <div
      className="bg-card rounded-lg p-3 cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-all border border-slate-200 group"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick?.()
      }}
    >
      {/* Priority Badge */}
      <div className="flex justify-between items-start mb-2">
        <Badge variant={priorityColors[priority]} className="text-xs">
          {priority}
        </Badge>
        {isDuesoon && days !== null && <span className="text-xs font-semibold text-destructive">⏰ {days}d</span>}
      </div>

      {/* Title */}
      <h4 className="font-medium text-foreground text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
        {title}
      </h4>

      {/* Description */}
      {description && <p className="text-xs text-muted-foreground line-clamp-1 mb-2">{description}</p>}

      {/* Footer: Assignee + Comments */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-200">
        {assignee ? (
          <Avatar className="h-6 w-6">
            <AvatarFallback className="text-xs">{assignee.name.charAt(0)}</AvatarFallback>
          </Avatar>
        ) : (
          <div className="w-6 h-6 bg-muted rounded-full" />
        )}
        {commentCount > 0 && (
          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">💬 {commentCount}</span>
        )}
      </div>
    </div>
  )
}

export { TaskCard }
