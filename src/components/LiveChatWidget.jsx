import { useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import useAnimatedPresence from '../hooks/useAnimatedPresence';

export default function LiveChatWidget({
  open,
  hideFab,
  onToggle,
  messages,
  onSendMessage,
}) {
  const [draft, setDraft] = useState('');
  const { rendered, shown } = useAnimatedPresence(open, 240);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onSendMessage(text);
    setDraft('');
  };

  return (
    <>
      {!hideFab && (
        <button
          type="button"
          className="btn btn--quiet chat-fab"
          onClick={onToggle}
          aria-expanded={open}
          aria-label={open ? 'Tutup live chat' : 'Buka live chat'}
        >
          <MessageSquare size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>Live chat</span>
        </button>
      )}

      {rendered && (
        <aside
          className="chat-box"
          data-state={shown ? 'open' : 'closed'}
          aria-label="Obrolan langsung dengan dapur"
        >
          <div className="chat-box__head">
            <strong>Live chat Omah Bakpia</strong>
            <button
              type="button"
              className="toast-bar__close"
              style={{ color: 'var(--color-ink)' }}
              aria-label="Tutup jendela chat"
              onClick={onToggle}
            >
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="chat-box__messages">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`chat-msg ${
                  m.sender === 'user' ? 'chat-msg--user' : 'chat-msg--admin'
                }`}
              >
                <div>{m.text}</div>
                <small style={{ opacity: 0.7 }}>{m.time}</small>
              </div>
            ))}
          </div>

          <form className="chat-box__form" onSubmit={handleSubmit}>
            <label htmlFor="livechat-input" className="visually-hidden">
              Tulis pesan live chat
            </label>
            <input
              id="livechat-input"
              type="text"
              className="field-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Tanya stok atau ongkir"
            />
            <button
              type="submit"
              className="btn"
              aria-label="Kirim pesan"
            >
              <Send size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
