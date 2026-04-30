// ─────────────────────────────────────────────
//  ChatPage — Multilingual AI Job Helper
// ─────────────────────────────────────────────
import { useState, useRef, useEffect } from 'react'
import { LANG } from '../data/data.js'
import { useClaude } from '../hooks/useClaude.js'
import { TypingDots, Spinner } from './UI.jsx'

export default function ChatPage() {
  const [lang,    setLang]  = useState('English')
  const [msgs,    setMsgs]  = useState([])
  const [input,   setInput] = useState('')
  const { ask, loading }    = useClaude()
  const bottomRef  = useRef(null)
  const inputRef   = useRef(null)
  const cfg        = LANG[lang]

  // Init greeting whenever language changes
  useEffect(() => {
    setMsgs([{ role: 'bot', text: cfg.greeting, time: now() }])
    setInput('')
  }, [lang])

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, loading])

  const now = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

  const send = async (text) => {
    const msg = (text ?? input).trim()
    if (!msg || loading) return
    setInput('')

    const userMsg = { role: 'user', text: msg, time: now() }
    const nextMsgs = [...msgs, userMsg]
    setMsgs(nextMsgs)

    // Build message history (skip the initial greeting)
    const history = nextMsgs
      .slice(1)
      .map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }))

    try {
      const reply = await ask({ messages: history, system: cfg.systemPrompt })
      setMsgs(p => [...p, { role: 'bot', text: reply, time: now() }])
    } catch {
      setMsgs(p => [...p, {
        role: 'bot',
        text: lang === 'Tamil'
          ? 'மன்னிக்கவும், இணைப்பு பிழை. மீண்டும் முயற்சிக்கவும்.'
          : lang === 'Hindi'
          ? 'माफ करें, कनेक्शन में समस्या है। कृपया दोबारा कोशिश करें।'
          : 'Sorry, connection error. Please try again.',
        time: now(),
      }])
    }
  }

  const onKey = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  const clearChat = () => {
    setMsgs([{ role: 'bot', text: cfg.greeting, time: now() }])
    setInput('')
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      <style>{`
        /* ── Sidebar ── */
        .chat-sidebar {
          width: 220px; flex-shrink: 0;
          background: var(--wh); border-right: 1px solid var(--br);
          padding: 18px 13px; overflow-y: auto;
          display: flex; flex-direction: column; gap: 6px;
        }
        .cs-label {
          font-size: 10px; font-weight: 800;
          text-transform: uppercase; letter-spacing: .1em;
          color: var(--gy); margin: 10px 0 7px; padding: 0 3px;
        }
        .lang-btn {
          width: 100%; padding: 10px 12px;
          border: 1.5px solid var(--br); border-radius: var(--r-md);
          background: var(--wh); cursor: pointer; text-align: left;
          font-family: var(--font-body); font-size: 14px; font-weight: 500;
          color: var(--dk); display: flex; align-items: center; gap: 8px;
          transition: all var(--t-fast);
        }
        .lang-btn:hover { border-color: var(--tl); background: var(--tl-l); }
        .lang-btn.on { border-color: var(--tl); background: var(--tl); color: #fff; }
        .sep { height: 1px; background: var(--br); margin: 8px 0; }
        .q-btn {
          width: 100%; padding: 9px 10px;
          border: 1px solid var(--br); border-radius: var(--r-sm);
          background: var(--cr); cursor: pointer; text-align: left;
          font-family: var(--font-body); font-size: 12px; color: var(--gy);
          transition: all var(--t-fast); line-height: 1.45;
        }
        .q-btn:hover { background: var(--sf-l); color: var(--sf-d); border-color: var(--sf); }
        .clear-btn {
          margin-top: auto; width: 100%; padding: 9px;
          border: 1px solid var(--br); border-radius: var(--r-sm);
          background: var(--wh); cursor: pointer;
          font-family: var(--font-body); font-size: 12px; color: var(--gy);
          transition: all var(--t-fast);
        }
        .clear-btn:hover { background: var(--rs-l); color: var(--rs); border-color: var(--rs); }

        /* ── Chat main ── */
        .chat-main { flex: 1; display: flex; flex-direction: column; background: var(--cr); min-width: 0; }
        .chat-topbar {
          padding: 12px 18px; background: var(--wh);
          border-bottom: 1px solid var(--br);
          display: flex; align-items: center; gap: 10px;
        }
        .chat-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, var(--tl), var(--sf));
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; color: #fff;
        }
        .chat-info-name { font-size: 14px; font-weight: 700; color: var(--dk); }
        .chat-info-sub  { font-size: 12px; color: var(--gy); }
        .online-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #4CAF50; margin-left: auto;
          box-shadow: 0 0 0 2px rgba(76,175,80,.25);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%,100% { box-shadow: 0 0 0 2px rgba(76,175,80,.25); }
          50%      { box-shadow: 0 0 0 5px rgba(76,175,80,.1);  }
        }

        /* ── Messages ── */
        .msgs-area {
          flex: 1; overflow-y: auto; padding: 20px;
          display: flex; flex-direction: column; gap: 14px;
        }
        .msg-wrap { display: flex; flex-direction: column; max-width: 72%; }
        .msg-wrap.bot  { align-self: flex-start; }
        .msg-wrap.user { align-self: flex-end; align-items: flex-end; }
        .msg-from {
          font-size: 11px; font-weight: 700; color: var(--gy);
          margin-bottom: 4px; padding: 0 4px;
        }
        .msg-bub {
          padding: 13px 16px; border-radius: 16px;
          font-size: 14px; line-height: 1.7; white-space: pre-wrap;
        }
        .msg-bub.bot {
          background: var(--wh); border: 1px solid var(--br);
          color: var(--dk); border-bottom-left-radius: 4px;
          box-shadow: var(--shadow-sm);
        }
        .msg-bub.user {
          background: var(--tl); color: #fff;
          border-bottom-right-radius: 4px;
        }
        .msg-time { font-size: 10px; color: var(--gy); margin-top: 4px; padding: 0 4px; }

        /* ── Input ── */
        .chat-input-wrap {
          padding: 13px 18px; background: var(--wh);
          border-top: 1px solid var(--br);
          display: flex; gap: 10px; align-items: flex-end;
        }
        .chat-input {
          flex: 1; padding: 11px 14px;
          border: 1.5px solid var(--br); border-radius: var(--r-md);
          font-family: var(--font-body); font-size: 14px; color: var(--dk);
          resize: none; outline: none; max-height: 110px;
          transition: border-color var(--t-fast); line-height: 1.5;
        }
        .chat-input:focus { border-color: var(--tl); }
        .send-btn {
          padding: 11px 18px;
          background: var(--tl); color: #fff; border: none;
          border-radius: var(--r-md); cursor: pointer;
          font-family: var(--font-body); font-size: 14px; font-weight: 600;
          transition: all var(--t-fast); white-space: nowrap;
          display: flex; align-items: center; gap: 6px;
        }
        .send-btn:hover:not(:disabled) { background: var(--tl-d); transform: translateY(-1px); }
        .send-btn:disabled { background: var(--br); cursor: not-allowed; transform: none; }

        @media(max-width:700px) { .chat-sidebar { display: none; } }
      `}</style>

      {/* ── Sidebar ── */}
      <div className="chat-sidebar">
        <div className="cs-label">🌐 Choose Language</div>
        {Object.entries(LANG).map(([l, c]) => (
          <button
            key={l}
            className={`lang-btn${lang === l ? ' on' : ''}`}
            onClick={() => setLang(l)}
          >
            <span>{c.flag}</span>
            <span>{c.label}</span>
          </button>
        ))}

        <div className="sep" />
        <div className="cs-label">⚡ Quick Questions</div>
        {cfg.quickQuestions.map(q => (
          <button key={q} className="q-btn" onClick={() => send(q)} disabled={loading}>
            {q}
          </button>
        ))}

        <button className="clear-btn" onClick={clearChat}>
          🗑 Clear Chat
        </button>
      </div>

      {/* ── Chat Main ── */}
      <div className="chat-main">
        {/* Top bar */}
        <div className="chat-topbar">
          <div className="chat-avatar">✦</div>
          <div>
            <div className="chat-info-name">ShaktiJobs AI Assistant</div>
            <div className="chat-info-sub">
              Answers in {cfg.label} · Job guidance & career help
            </div>
          </div>
          <div className="online-dot" title="Online" />
        </div>

        {/* Messages */}
        <div className="msgs-area">
          {msgs.map((m, i) => (
            <div key={i} className={`msg-wrap ${m.role}`} style={{ animation: 'fadeUp .3s ease both' }}>
              <div className="msg-from">
                {m.role === 'bot' ? '✦ ShaktiJobs AI' : 'You'}
              </div>
              <div className={`msg-bub ${m.role}`}>{m.text}</div>
              <div className="msg-time">{m.time}</div>
            </div>
          ))}

          {loading && (
            <div className="msg-wrap bot">
              <div className="msg-from">✦ ShaktiJobs AI</div>
              <div className="msg-bub bot">
                <TypingDots />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="chat-input-wrap">
          <textarea
            ref={inputRef}
            className="chat-input"
            rows={1}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKey}
            placeholder={cfg.placeholder}
            disabled={loading}
          />
          <button
            className="send-btn"
            onClick={() => send()}
            disabled={!input.trim() || loading}
          >
            {loading ? <Spinner size={16} /> : 'Send'}
            {!loading && '→'}
          </button>
        </div>
      </div>
    </div>
  )
}
