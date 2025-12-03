"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const Sidebar = () => {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: "📊" },
    { href: "/boards", label: "Boards", icon: "📋" },
    { href: "/calendar", label: "Calendário", icon: "📅" },
    { href: "/meetings", label: "Reuniões", icon: "🤝" },
    { href: "/crm", label: "CRM", icon: "👥" },
    { href: "/reports", label: "Relatórios", icon: "📈" },
    { href: "/settings", label: "Configurações", icon: "⚙️" },
  ]

  return (
    <div
      className={cn(
        "fixed left-0 top-0 h-screen bg-card border-r border-slate-200 transition-all duration-300 z-40",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        {!isCollapsed && <h1 className="text-lg font-bold text-primary">CRM</h1>}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 hover:bg-muted rounded-lg transition-colors"
          aria-label={isCollapsed ? "Expandir" : "Colapsar"}
        >
          {isCollapsed ? "→" : "←"}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="mt-4 space-y-1 px-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted",
              )}
              title={isCollapsed ? item.label : ""}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-4 left-4 right-4">
        <Link
          href="/settings/profile"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold">
            JD
          </div>
          {!isCollapsed && (
            <div className="text-sm">
              <p className="font-medium">João Silva</p>
              <p className="text-xs text-muted-foreground">Admin</p>
            </div>
          )}
        </Link>
      </div>
    </div>
  )
}

export { Sidebar }
