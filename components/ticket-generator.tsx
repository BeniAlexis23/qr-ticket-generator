"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { storage, type User, type Ticket } from "@/lib/storage"
import { generateQRCode } from "@/lib/qr-generator"
import TicketDisplay from "./ticket-display"

export default function TicketGenerator() {
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState<string>("")
  const [quantity, setQuantity] = useState<string>("1")
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setUsers(storage.getUsers())
    setTickets(storage.getTickets())
  }

  const handleGenerateTickets = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedUser || !quantity) return

    setLoading(true)
    try {
      const ticketQuantity = Number.parseInt(quantity)
      const user = users.find((u) => u.id === selectedUser)

      if (!user) return

      const newTickets: Ticket[] = []

      for (let i = 0; i < ticketQuantity; i++) {
        const ticketCode = `TKT-${Date.now()}-${i}`
        const qrData = await generateQRCode(ticketCode)

        const ticket: Ticket = {
          id: `ticket-${Date.now()}-${i}`,
          code: ticketCode,
          userId: selectedUser,
          quantity: 1,
          createdAt: new Date().toISOString(),
          qrData,
          sold: false,
        }

        storage.addTicket(ticket)
        newTickets.push(ticket)
      }

      setTickets(storage.getTickets())
      setSelectedUser("")
      setQuantity("1")
    } catch (error) {
      console.error("Error generating tickets:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteTicket = (ticketId: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este ticket?")) {
      storage.deleteTicket(ticketId)
      setTickets(storage.getTickets())
    }
  }

  const handleTransferTicket = () => {
    setTickets(storage.getTickets())
  }

  const userTickets = selectedUser ? tickets.filter((t) => t.userId === selectedUser) : []
  const selectedUserName = users.find((u) => u.id === selectedUser)?.name

  return (
    <div className="space-y-6">
      {/* Generation Form */}
      <Card className="p-6 bg-card border-border">
        <h2 className="text-xl font-bold mb-4 text-foreground">Generar Tickets con QR</h2>
        <form onSubmit={handleGenerateTickets} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Seleccionar Usuario</label>
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground"
            >
              <option value="">-- Selecciona un usuario --</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Cantidad de Tickets</label>
            <Input
              type="number"
              min="1"
              max="100"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="bg-input border-input"
            />
          </div>

          <Button type="submit" disabled={loading || !selectedUser} className="w-full bg-primary hover:bg-primary/90">
            {loading ? "Generando..." : "Generar Tickets"}
          </Button>
        </form>
      </Card>

      {/* Tickets Display */}
      {selectedUserName && (
        <div>
          <h2 className="text-xl font-bold mb-4 text-foreground">
            Tickets de {selectedUserName} ({userTickets.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userTickets.map((ticket) => (
              <TicketDisplay
                key={ticket.id}
                ticket={ticket}
                onDelete={handleDeleteTicket}
                onTransfer={handleTransferTicket}
              />
            ))}
          </div>
          {userTickets.length === 0 && (
            <Card className="p-8 text-center bg-card border-border">
              <p className="text-muted-foreground">No hay tickets generados para este usuario</p>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
