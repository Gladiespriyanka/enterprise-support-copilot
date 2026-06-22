import { useState } from 'react'
import { TicketRead } from '../api'

type Props = {
  tickets: TicketRead[]
  loading: boolean
  onCreateTicket: (title: string, description: string) => Promise<void>
}

function TicketList({ tickets, loading, onCreateTicket }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!title.trim() || !description.trim()) {
      setError('Both title and description are required.')
      return
    }

    setError(null)
    await onCreateTicket(title, description)
    setTitle('')
    setDescription('')
  }

  return (
    <section>
      <div style={{ marginBottom: '1rem' }}>
        <h2>Tickets</h2>
        <p style={{ color: '#6b7280' }}>Create new tickets and review open support requests.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem', display: 'grid', gap: '0.75rem' }}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Ticket title"
          style={{ padding: '0.75rem', borderRadius: 8, border: '1px solid #d1d5db' }}
        />
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Ticket description"
          rows={4}
          style={{ padding: '0.75rem', borderRadius: 8, border: '1px solid #d1d5db' }}
        />
        {error ? <p style={{ color: '#b91c1c' }}>{error}</p> : null}
        <button type="submit" style={{ padding: '0.75rem 1rem', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff' }}>
          Create Ticket
        </button>
      </form>

      <div style={{ background: '#fff', borderRadius: 16, padding: '1rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.08)' }}>
        {loading ? (
          <p>Loading tickets...</p>
        ) : tickets.length === 0 ? (
          <p>No tickets yet. Create one above.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
            {tickets.map((ticket) => (
              <li key={ticket.id} style={{ padding: '1rem', borderRadius: 12, background: '#f8fafc', border: '1px solid #e5e7eb' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <strong>{ticket.title}</strong>
                  <span style={{ color: '#6b7280' }}>{ticket.status}</span>
                </div>
                <p style={{ margin: 0, color: '#374151' }}>{ticket.description}</p>
                {ticket.assigned_to ? <p style={{ marginTop: '0.75rem', color: '#4b5563' }}>Assigned to: {ticket.assigned_to}</p> : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default TicketList
