import { useState } from 'react'

type Props = {
  reply: string
  error: string | null
  onSendMessage: (message: string) => Promise<void>
}

function ChatPanel({ reply, error, onSendMessage }: Props) {
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!message.trim()) return

    setSending(true)
    await onSendMessage(message)
    setSending(false)
    setMessage('')
  }

  return (
    <section>
      <div style={{ marginBottom: '1rem' }}>
        <h2>Support Chat</h2>
        <p style={{ color: '#6b7280' }}>Ask the copilot for help with support-related questions.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask the support copilot a question"
          rows={5}
          style={{ padding: '0.75rem', borderRadius: 8, border: '1px solid #d1d5db' }}
        />
        <button
          type="submit"
          disabled={sending}
          style={{ padding: '0.75rem 1rem', borderRadius: 8, border: 'none', background: '#10b981', color: '#fff' }}
        >
          {sending ? 'Sending...' : 'Send'}
        </button>
      </form>

      <div style={{ marginTop: '1.5rem', background: '#fff', borderRadius: 16, padding: '1rem', boxShadow: '0 1px 3px rgba(15, 23, 42, 0.08)' }}>
        <h3 style={{ marginTop: 0 }}>Reply</h3>
        {error ? <p style={{ color: '#b91c1c' }}>{error}</p> : <p>{reply || 'No message sent yet.'}</p>}
      </div>
    </section>
  )
}

export default ChatPanel
