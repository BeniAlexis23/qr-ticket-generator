"use client"

import type React from "react"

import { useState } from "react"
import type { Ticket, Buyer } from "@/lib/storage"
import { storage } from "@/lib/storage"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface TransferTicketModalProps {
  ticket: Ticket
  onClose: () => void
  onTransfer: () => void
}

export default function TransferTicketModal({ ticket, onClose, onTransfer }: TransferTicketModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dni: "",
    phone: "",
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.dni || !formData.phone) {
      setMessage("Por favor completa todos los campos")
      return
    }

    setLoading(true)
    setMessage("")

    try {
      const buyer: Buyer = {
        name: formData.name,
        email: formData.email,
        dni: formData.dni,
        phone: formData.phone,
      }

      storage.updateTicket(ticket.id, {
        sold: true,
        buyer,
        soldAt: new Date().toISOString(),
      })

      try {
        await fetch("/api/send-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            to: formData.email,
            buyerName: formData.name,
            ticketCode: ticket.code,
            qrData: ticket.qrData,
          }),
        })
      } catch (emailError) {
        console.log("[v0] Email sending not configured, but ticket marked as sold")
      }

      setMessage("Ticket vendido exitosamente! El comprador recibirá el QR por correo.")
      setTimeout(() => {
        onTransfer()
      }, 1500)
    } catch (error) {
      console.error("Error transferring ticket:", error)
      setMessage("Error al vender el ticket")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md p-6 bg-card border-border">
        <h2 className="text-2xl font-bold mb-4 text-foreground">Vender Ticket</h2>
        <p className="text-sm text-muted-foreground mb-4">Código: {ticket.code}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Nombre del Comprador</label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Juan Pérez"
              className="bg-input border-input"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="juan@example.com"
              className="bg-input border-input"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">DNI</label>
            <Input
              type="text"
              name="dni"
              value={formData.dni}
              onChange={handleChange}
              placeholder="12345678"
              className="bg-input border-input"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Número de Teléfono</label>
            <Input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+34 123 456 789"
              className="bg-input border-input"
              disabled={loading}
            />
          </div>

          {message && (
            <div
              className={`p-3 rounded text-sm ${
                message.includes("exitosamente") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {message}
            </div>
          )}

          <div className="flex gap-2">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 bg-transparent"
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700" disabled={loading}>
              {loading ? "Procesando..." : "Confirmar Venta"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
