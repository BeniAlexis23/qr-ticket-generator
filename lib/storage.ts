interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

interface Buyer {
  name: string
  email: string
  dni: string
  phone: string
}

interface Ticket {
  id: string
  code: string
  userId: string | null
  quantity: number
  createdAt: string
  qrData: string
  sold: boolean
  buyer?: Buyer
  soldAt?: string
}

interface Assignment {
  ticketId: string
  userId: string
  quantity: number
  assignedAt: string
}

const USERS_KEY = "app_users"
const TICKETS_KEY = "app_tickets"
const ASSIGNMENTS_KEY = "app_assignments"

export const storage = {
  // Users
  getUsers: (): User[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(USERS_KEY)
    return data ? JSON.parse(data) : []
  },

  addUser: (user: User) => {
    if (typeof window === "undefined") return
    const users = storage.getUsers()
    users.push(user)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  },

  deleteUser: (id: string) => {
    if (typeof window === "undefined") return
    const users = storage.getUsers().filter((u) => u.id !== id)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  },

  // Tickets
  getTickets: (): Ticket[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(TICKETS_KEY)
    return data ? JSON.parse(data) : []
  },

  addTicket: (ticket: Ticket) => {
    if (typeof window === "undefined") return
    const tickets = storage.getTickets()
    tickets.push(ticket)
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets))
  },

  updateTicket: (id: string, updates: Partial<Ticket>) => {
    if (typeof window === "undefined") return
    const tickets = storage.getTickets().map((t) => (t.id === id ? { ...t, ...updates } : t))
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets))
  },

  deleteTicket: (id: string) => {
    if (typeof window === "undefined") return
    const tickets = storage.getTickets().filter((t) => t.id !== id)
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets))
  },

  // Assignments
  getAssignments: (): Assignment[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(ASSIGNMENTS_KEY)
    return data ? JSON.parse(data) : []
  },

  addAssignment: (assignment: Assignment) => {
    if (typeof window === "undefined") return
    const assignments = storage.getAssignments()
    assignments.push(assignment)
    localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(assignments))
  },
}

export type { User, Ticket, Assignment, Buyer }
