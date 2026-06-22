export type TicketCreate = {
  title: string
  description: string
}

export type TicketRead = {
  id: number
  title: string
  description: string
  status: string
  assigned_to?: string | null
}

export type ChatResponse = {
  reply: string
}

const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

function apiUrl(path: string) {
  return `${baseUrl}${path}`
}

export async function fetchTickets(): Promise<TicketRead[]> {
  const response = await fetch(apiUrl('/api/tickets'))
  if (!response.ok) {
    throw new Error('Unable to load tickets')
  }
  return response.json()
}

export async function createTicket(ticket: TicketCreate): Promise<TicketRead> {
  const response = await fetch(apiUrl('/api/tickets'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ticket),
  })
  if (!response.ok) {
    throw new Error('Unable to create ticket')
  }
  return response.json()
}

export async function sendChatMessage(message: string): Promise<ChatResponse> {
  const response = await fetch(apiUrl('/api/chat'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  })
  if (!response.ok) {
    throw new Error('Unable to send chat message')
  }
  return response.json()
}
