"use client"

import type React from "react"
import { Button } from "@/components/ui/button"

interface TopbarProps {
  title: string
  actions?: React.ReactNode
}

const Topbar: React.FC<TopbarProps> = ({ title, actions }) => {
  return (
    <div className="bg-card border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        {actions}
        <Button variant="ghost" size="icon">
          🔔
        </Button>
        <Button variant="ghost" size="icon">
          👤
        </Button>
      </div>
    </div>
  )
}

export { Topbar }
