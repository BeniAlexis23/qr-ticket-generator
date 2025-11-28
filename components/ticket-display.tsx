"use client"

import type { Ticket } from "@/lib/storage"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { generateTicketPDF, generateTicketPDFAsBase64 } from "@/lib/pdf-generator"
import TransferTicketModal from "./transfer-ticket-modal"

interface TicketDisplayProps {
  ticket: Ticket
  onDelete: (id: string) => void
  onTransfer: (id: string) => void
}

export default function TicketDisplay({ ticket, onDelete, onTransfer }: TicketDisplayProps) {
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [isSendingEmail, setIsSendingEmail] = useState(false)

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = ticket.qrData
    link.download = `${ticket.code}.png`
    link.click()
  }

  const handleDownloadPDF = async () => {
    await generateTicketPDF(ticket, `ticket-${ticket.id}`)
  }

  const handleSendEmail = async () => {
    if (!ticket.sold || !ticket.buyer) {
      alert("Solo puedes enviar emails de tickets vendidos")
      return
    }

    setIsSendingEmail(true)
    try {
      const pdfBase64 = await generateTicketPDFAsBase64(ticket, `ticket-${ticket.id}`)

      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: ticket.buyer.email,
          buyerName: ticket.buyer.name,
          ticketCode: ticket.code,
          qrData: ticket.qrData,
          pdfBase64: pdfBase64,
        }),
      })

      const result = await response.json()
      if (result.success) {
        alert("Email enviado exitosamente a " + ticket.buyer.email)
      } else {
        alert("Error al enviar email: " + result.error)
      }
    } catch (error) {
      console.error("Error sending email:", error)
      alert("Error al enviar email. Asegúrate de tener configurada la integración de correo.")
    } finally {
      setIsSendingEmail(false)
    }
  }

  const handlePrint = () => {
    const printWindow = window.open()
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${ticket.code}</title>
            <style>
              body { display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; background: white; }
              .ticket { text-align: center; padding: 20px; }
              .code { margin: 20px 0; font-weight: bold; font-size: 18px; font-family: monospace; }
              img { max-width: 300px; }
            </style>
          </head>
          <body>
            <div class="ticket">
              <h1>Ticket QR</h1>
              <div class="code">${ticket.code}</div>
              <img src="${ticket.qrData}" alt="QR Code">
            </div>
          </body>
        </html>
      `)
      printWindow.document.close()
      printWindow.print()
    }
  }

  const cardBackground = ticket.sold ? "bg-green-50 border-green-300" : "bg-card border-border"
  const statusBadge = ticket.sold ? (
    <div className="text-center mb-3 px-3 py-1 bg-green-200 text-green-800 rounded text-sm font-semibold">
      Vendido ✓
    </div>
  ) : null

  return (
    <>
      <div id={`ticket-${ticket.id}`}>
        <Card className={`p-4 ${cardBackground} overflow-hidden`}>
          <div className="space-y-3">
            {statusBadge}
            {ticket.sold && ticket.buyer && (
              <div className="text-xs text-muted-foreground bg-white p-2 rounded border border-green-200">
                <p>
                  <strong>Comprador:</strong> {ticket.buyer.name}
                </p>
                <p>
                  <strong>Email:</strong> {ticket.buyer.email}
                </p>
                <p>
                  <strong>DNI:</strong> {ticket.buyer.dni}
                </p>
                <p>
                  <strong>Teléfono:</strong> {ticket.buyer.phone}
                </p>
              </div>
            )}
            <p className="text-sm font-mono text-muted-foreground text-center break-all">{ticket.code}</p>
            <div className="flex justify-center">
              <img src={ticket.qrData || "/placeholder.svg"} alt="QR Code" className="w-48 h-48" />
            </div>
            <div className="flex gap-2 flex-col">
              <div className="flex gap-2">
                <Button onClick={handleDownload} variant="outline" size="sm" className="flex-1 bg-transparent">
                  Descargar QR
                </Button>
                <Button
                  onClick={handleDownloadPDF}
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-blue-100 text-blue-800 hover:bg-blue-200"
                >
                  Descargar PDF
                </Button>
              </div>
              <Button onClick={handlePrint} variant="outline" size="sm" className="w-full bg-transparent">
                Imprimir
              </Button>
              {ticket.sold && ticket.buyer && (
                <Button
                  onClick={handleSendEmail}
                  disabled={isSendingEmail}
                  variant="outline"
                  size="sm"
                  className="w-full bg-purple-100 text-purple-800 hover:bg-purple-200"
                >
                  {isSendingEmail ? "Enviando..." : "Enviar PDF por Email"}
                </Button>
              )}
              {!ticket.sold && (
                <div className="flex gap-2">
                  <Button
                    onClick={() => setShowTransferModal(true)}
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-green-100 text-green-800 hover:bg-green-200"
                  >
                    Vender
                  </Button>
                  <Button
                    onClick={() => onDelete(ticket.id)}
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-red-100 text-red-800 hover:bg-red-200"
                  >
                    Eliminar
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      {showTransferModal && (
        <TransferTicketModal
          ticket={ticket}
          onClose={() => setShowTransferModal(false)}
          onTransfer={() => {
            setShowTransferModal(false)
            onTransfer(ticket.id)
          }}
        />
      )}
    </>
  )
}
