import { useEffect, useState } from 'react'
import { fetchTickets, createTicket, sendChatMessage, TicketRead } from './api'
import TicketList from './components/TicketList'
import ChatPanel from './components/ChatPanel'

function App() {
  const [tickets, setTickets] = useState<TicketRead[]>([])
  const [loading, setLoading] = useState(true)
  const [chatReply, setChatReply] = useState<string>('')
  const [chatError, setChatError] = useState<string | null>(null)

  useEffect(() => {
    fetchTickets()
      .then(setTickets)
      .catch((error) => {
        console.error(error)
      })
      .finally(() => setLoading(false))
  }, [])

  const handleCreateTicket = async (title: string, description: string) => {
    const newTicket = await createTicket({ title, description })
    setTickets((current) => [...current, newTicket])
  }

  const handleSendChat = async (message: string) => {
    setChatError(null)
    try {
      const response = await sendChatMessage(message)
      setChatReply(response.reply)
    } catch (error) {
      setChatError('Unable to send chat message.')
    }
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem' }}>
      <header style={{ marginBottom: '1.5rem' }}>
        <h1>Enterprise Support Copilot</h1>
        <p style={{ color: '#4b5563' }}>
          Track support tickets and chat with the backend support assistant.
        </p>
      </header>

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1.5fr 1fr' }}>
        <TicketList tickets={tickets} loading={loading} onCreateTicket={handleCreateTicket} />
        <ChatPanel reply={chatReply} error={chatError} onSendMessage={handleSendChat} />
      </div>
    </div>
  )
}

export default App
