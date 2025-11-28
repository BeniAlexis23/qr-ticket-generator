"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { storage, type User } from "@/lib/storage"

export default function UserManager() {
  const [users, setUsers] = useState<User[]>([])
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = () => {
    setUsers(storage.getUsers())
  }

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      createdAt: new Date().toISOString(),
    }

    storage.addUser(newUser)
    setUsers(storage.getUsers())
    setName("")
    setEmail("")
  }

  const handleDeleteUser = (id: string) => {
    storage.deleteUser(id)
    setUsers(storage.getUsers())
  }

  return (
    <div className="space-y-6">
      {/* Form */}
      <Card className="p-6 bg-card border-border">
        <h2 className="text-xl font-bold mb-4 text-foreground">Agregar Nuevo Usuario</h2>
        <form onSubmit={handleAddUser} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="text"
              placeholder="Nombre del usuario"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-input border-input"
            />
            <Input
              type="email"
              placeholder="Email del usuario"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-input border-input"
            />
          </div>
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
            Agregar Usuario
          </Button>
        </form>
      </Card>

      {/* Users List */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-foreground">Usuarios Registrados</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((user) => (
            <Card key={user.id} className="p-4 bg-card border-border">
              <p className="font-semibold text-foreground">{user.name}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <Button variant="destructive" size="sm" onClick={() => handleDeleteUser(user.id)} className="mt-3 w-full">
                Eliminar
              </Button>
            </Card>
          ))}
        </div>
        {users.length === 0 && (
          <Card className="p-8 text-center bg-card border-border">
            <p className="text-muted-foreground">No hay usuarios registrados</p>
          </Card>
        )}
      </div>
    </div>
  )
}
