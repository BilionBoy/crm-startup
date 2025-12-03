"use client"
import { Topbar } from "@/components/layout/topbar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export default function MeetingsPage() {
  const meetings = [
    {
      id: 1,
      title: "Standup Daily",
      date: "2025-12-04",
      time: "10:00",
      duration: 30,
      organizer: { name: "João Silva" },
      attendees: [{ name: "Maria Santos" }, { name: "Pedro Costa" }],
      status: "upcoming",
    },
    {
      id: 2,
      title: "Planning Sprint 2",
      date: "2025-12-05",
      time: "14:00",
      duration: 60,
      organizer: { name: "Maria Santos" },
      attendees: [{ name: "João Silva" }, { name: "Pedro Costa" }],
      status: "upcoming",
    },
  ]

  return (
    <div className="flex flex-col h-full">
      <Topbar
        title="Reuniões"
        actions={
          <Button variant="default" size="sm">
            + Agendar Reunião
          </Button>
        }
      />

      <div className="p-6 overflow-auto">
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <Card key={meeting.id} className="hover:border-primary/50 cursor-pointer transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{meeting.title}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span>📅 {meeting.date}</span>
                      <span>🕐 {meeting.time}</span>
                      <span>⏱ {meeting.duration}min</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {meeting.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">{meeting.organizer.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">{meeting.organizer.name}</p>
                      <p className="text-xs text-muted-foreground">Organizador</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {meeting.attendees.map((attendee, idx) => (
                        <Avatar key={idx} className="h-8 w-8 ring-2 ring-card">
                          <AvatarFallback className="text-xs">{attendee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <Button variant="default" size="sm">
                      Entrar no Zoom
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
