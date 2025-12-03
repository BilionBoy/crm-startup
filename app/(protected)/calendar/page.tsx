"use client"

import { useState } from "react"
import { Topbar } from "@/components/layout/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())

  const events = [
    { id: 1, title: "Standup Daily", time: "10:00", duration: 30, attendees: 5 },
    { id: 2, title: "Planning Sprint", time: "14:00", duration: 60, attendees: 8 },
    { id: 3, title: "Review do Projeto", time: "16:00", duration: 45, attendees: 3 },
  ]

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const currentMonth = selectedDate.getMonth()
  const currentYear = selectedDate.getFullYear()
  const daysInMonth = getDaysInMonth(selectedDate)
  const firstDay = getFirstDayOfMonth(selectedDate)

  const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ]

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  return (
    <div className="flex flex-col h-full">
      <Topbar title="Calendário" />

      <div className="p-6 overflow-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>
                  {months[currentMonth]} {currentYear}
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    ←
                  </Button>
                  <Button variant="ghost" size="sm">
                    →
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"].map((day) => (
                  <div key={day} className="text-center font-semibold text-xs text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="p-2 text-center" />
                ))}

                {days.map((day) => (
                  <div
                    key={day}
                    onClick={() => setSelectedDate(new Date(currentYear, currentMonth, day))}
                    className={`p-2 text-center rounded-lg cursor-pointer transition-colors ${
                      selectedDate.getDate() === day && selectedDate.getMonth() === currentMonth
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                {selectedDate.toLocaleDateString("pt-BR", { weekday: "long", month: "long", day: "numeric" })}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="border border-slate-200 rounded-lg p-3 hover:bg-muted transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-medium text-foreground">{event.title}</p>
                    <Badge variant="secondary" className="text-xs">
                      {event.time}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{event.duration} minutos</p>
                  <p className="text-xs text-muted-foreground mt-1">👥 {event.attendees} participantes</p>
                </div>
              ))}
              <Button variant="default" size="sm" className="w-full mt-4">
                + Novo Evento
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
