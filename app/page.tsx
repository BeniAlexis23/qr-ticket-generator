"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Dashboard from "@/components/dashboard"
import UserManager from "@/components/user-manager"
import TicketGenerator from "@/components/ticket-generator"

type View = "dashboard" | "users" | "tickets"

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("dashboard")

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Gestor de Tickets QR</h1>
          <p className="text-sm opacity-90">Genera y asigna tickets con códigos QR</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <div className="flex gap-4 mb-8 flex-wrap">
          <Button
            variant={currentView === "dashboard" ? "default" : "outline"}
            onClick={() => setCurrentView("dashboard")}
            className="flex-1 sm:flex-none"
          >
            Panel Principal
          </Button>
          <Button
            variant={currentView === "users" ? "default" : "outline"}
            onClick={() => setCurrentView("users")}
            className="flex-1 sm:flex-none"
          >
            Gestionar Usuarios
          </Button>
          <Button
            variant={currentView === "tickets" ? "default" : "outline"}
            onClick={() => setCurrentView("tickets")}
            className="flex-1 sm:flex-none"
          >
            Generar Tickets
          </Button>
        </div>

        {/* Content */}
        <div>
          {currentView === "dashboard" && <Dashboard />}
          {currentView === "users" && <UserManager />}
          {currentView === "tickets" && <TicketGenerator />}
        </div>
      </div>
    </main>
  )
}
