import { useEffect, useRef, useState } from 'react';
import { PawPrint, Send, Sparkles, X } from 'lucide-react';

export default function AskUsWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef(null);

  // keep the newest message in view
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, loading, open]);

  async function sendMessage(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || loading) return;
    setDraft('');
    setMessages(prev => [...prev, { role: 'user', text: message }]);
    setLoading(true);
    try {
      const response = await fetch('http://localhost:4000/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not get a response.');
      setMessages(prev => [...prev, { role: 'assistant', text: data.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: error.message || 'Please start the backend and try again.' }]);
    } finally { setLoading(false); }
  }

  return (
    <div className="chat-widget">
      {open && (
        <section className="chat-panel" role="dialog" aria-label="Ask us anything chat">
          <div className="chat-panel-head">
            <div className="chat-avatar"><PawPrint size={19} /></div>
            <div><strong>Ask us anything</strong><span><span className="online-dot" /> AI assistant</span></div>
            <button className="chat-close" type="button" aria-label="Close chat" onClick={() => setOpen(false)}><X size={18} /></button>
          </div>
          <div className="chat-panel-body" ref={bodyRef}>
            <span className="chat-time">Paw &amp; Place · now</span>
            <div className="chat-bubble">Hi there! Ask me anything about our services, care, or Paw Pantry.</div>
            {messages.map((m, i) => <div key={i} className={`chat-bubble ${m.role === 'user' ? 'chat-bubble-user' : ''}`}>{m.text}</div>)}
            {loading && <div className="chat-coming-soon"><Sparkles size={13} /> Thinking…</div>}
          </div>
          <form className="chat-composer" onSubmit={sendMessage}>
            <label className="sr-only" htmlFor="chat-draft">Type your question</label>
            <input id="chat-draft" value={draft} onChange={e => setDraft(e.target.value)} placeholder="Ask us anything…" autoComplete="off" />
            <button type="submit" disabled={!draft.trim() || loading} aria-label="Send message"><Send size={16} /></button>
          </form>
          <div className="chat-powered">Powered by RAG</div>
        </section>
      )}
      <button className={`chat-launcher${open ? ' is-open' : ''}`} type="button" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(v => !v)}>
        {open ? <X size={19} /> : <PawPrint size={20} />}
        <span>{open ? 'Close' : 'Ask us anything'}</span>
      </button>
    </div>
  );
}