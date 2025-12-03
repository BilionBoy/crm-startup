"use client"

import type React from "react"
import { Card } from "@/components/ui/card"

interface StatsCardProps {
  label: string
  value: string | number
  trend?: number
  icon?: React.ReactNode
  color?: "blue" | "green" | "orange" | "purple"
}

const colorClasses = {
  blue: "border-l-4 border-blue-500 bg-blue-50",
  green: "border-l-4 border-green-500 bg-green-50",
  orange: "border-l-4 border-orange-500 bg-orange-50",
  purple: "border-l-4 border-purple-500 bg-purple-50",
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, trend, icon, color = "blue" }) => {
  return (
    <Card className={`${colorClasses[color]} border`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="text-3xl font-bold mt-2 text-foreground">{value}</p>
          {trend !== undefined && (
            <p className={`text-xs mt-2 ${trend > 0 ? "text-accent" : "text-destructive"}`}>
              {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}% vs mês anterior
            </p>
          )}
        </div>
        {icon && <div className="text-3xl opacity-40">{icon}</div>}
      </div>
    </Card>
  )
}

export { StatsCard }
