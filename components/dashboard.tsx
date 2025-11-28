"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { storage } from "@/lib/storage"

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTickets: 0,
    assignedTickets: 0,
  })

  useEffect(() => {
    const users = storage.getUsers()
    const tickets = storage.getTickets()
    const assignments = storage.getAssignments()

    const assignedTickets = assignments.reduce((sum, a) => sum + a.quantity, 0)

    setStats({
      totalUsers: users.length,
      totalTickets: tickets.reduce((sum, t) => sum + t.quantity, 0),
      assignedTickets,
    })
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="p-6 bg-card border-border">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Usuarios Registrados</h3>
        <p className="text-3xl font-bold text-primary">{stats.totalUsers}</p>
      </Card>
      <Card className="p-6 bg-card border-border">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Total de Tickets</h3>
        <p className="text-3xl font-bold text-primary">{stats.totalTickets}</p>
      </Card>
      <Card className="p-6 bg-card border-border">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Tickets Asignados</h3>
        <p className="text-3xl font-bold text-secondary">{stats.assignedTickets}</p>
      </Card>
    </div>
  )
}
