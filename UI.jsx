// ─────────────────────────────────────────────
//  Shared UI Primitives
// ─────────────────────────────────────────────

/* ── Spinner ── */
export function Spinner({ size = 20, dark = false, style = {} }) {
  return (
    <span style={{
      display: 'inline-block',
      width: size, height: size,
      border: `2px solid ${dark ? 'var(--br)' : 'rgba(255,255,255,.3)'}`,
      borderTopColor: dark ? 'var(--tl)' : '#fff',
      borderRadius: '50%',
      animation: 'spin .7s linear infinite',
      verticalAlign: 'middle',
      ...style,
    }} />
  )
}

/* ── Typing dots ── */
export function TypingDots() {
  const dot = (delay) => (
    <span key={delay} style={{
      display: 'inline-block',
      width: 7, height: 7,
      background: 'var(--gy)',
      borderRadius: '50%',
      animation: `bounce 1.2s ${delay}s infinite`,
    }} />
  )
  return (
    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center', padding: '4px 2px' }}>
      {[0, 0.2, 0.4].map(d => dot(d))}
    </span>
  )
}

/* ── Section header ── */
export function SectionHeader({ title, subtitle, center = false }) {
  return (
    <div style={{ marginBottom: 24, textAlign: center ? 'center' : 'left' }}>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 26, fontWeight: 700,
        color: 'var(--dk)',
      }}>{title}</h2>
      {subtitle && (
        <p style={{ color: 'var(--gy)', fontSize: 14, marginTop: 4 }}>{subtitle}</p>
      )}
    </div>
  )
}

/* ── Tag chip ── */
export function Tag({ children, color = 'teal' }) {
  const colors = {
    teal:   { bg: 'var(--tl-l)',  text: 'var(--tl-d)' },
    saffron:{ bg: 'var(--sf-l)',  text: 'var(--sf-d)' },
    rose:   { bg: 'var(--rs-l)',  text: 'var(--rs-d)' },
    indigo: { bg: '#EEF0FE',      text: '#4C5BB5'      },
    green:  { bg: '#E6F4EA',      text: '#2E7D32'      },
  }
  const c = colors[color] ?? colors.teal
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '3px 10px', borderRadius: 'var(--r-full)',
      fontSize: 11, fontWeight: 600,
      background: c.bg, color: c.text,
    }}>{children}</span>
  )
}

/* ── Button ── */
export function Btn({
  children, onClick, variant = 'primary',
  size = 'md', disabled = false, fullWidth = false,
  type = 'button', style = {},
}) {
  const sizes = {
    sm: { padding: '7px 14px', fontSize: 13 },
    md: { padding: '10px 20px', fontSize: 14 },
    lg: { padding: '14px 28px', fontSize: 16 },
  }
  const variants = {
    primary: {
      background: 'var(--tl)', color: '#fff', border: 'none',
    },
    secondary: {
      background: 'var(--wh)', color: 'var(--tl)',
      border: '1.5px solid var(--tl)',
    },
    saffron: {
      background: 'var(--sf)', color: '#fff', border: 'none',
    },
    ghost: {
      background: 'var(--wh)', color: 'var(--gy)',
      border: '1.5px solid var(--br)',
    },
    rose: {
      background: 'var(--rs)', color: '#fff', border: 'none',
    },
  }
  const v = variants[variant] ?? variants.primary
  const s = sizes[size] ?? sizes.md
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...v, ...s,
        borderRadius: 'var(--r-sm)',
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        transition: 'all var(--t-fast)',
        width: fullWidth ? '100%' : 'auto',
        display: 'inline-flex', alignItems: 'center',
        justifyContent: 'center', gap: 7,
        ...style,
      }}
    >
      {children}
    </button>
  )
}

/* ── Card ── */
export function Card({ children, style = {}, hover = false, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: 'var(--wh)',
        border: '1px solid var(--br)',
        borderRadius: 'var(--r-lg)',
        padding: 24,
        transition: 'all var(--t-med)',
        cursor: onClick ? 'pointer' : 'default',
        ...(hover ? { ':hover': { transform: 'translateY(-2px)' } } : {}),
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/* ── Stat block ── */
export function StatBlock({ number, label, color = 'var(--tl)' }) {
  return (
    <div style={{
      background: 'var(--wh)', border: '1px solid var(--br)',
      borderRadius: 'var(--r-md)', padding: '14px 18px',
      textAlign: 'center',
    }}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 26, fontWeight: 700, color,
      }}>{number}</div>
      <div style={{ fontSize: 12, color: 'var(--gy)', marginTop: 2 }}>{label}</div>
    </div>
  )
}

/* ── Info callout ── */
export function Callout({ children, color = 'teal', icon = '' }) {
  const colors = {
    teal:    { bg: 'var(--tl-l)', border: 'rgba(11,117,117,.2)', text: 'var(--tl-d)' },
    saffron: { bg: 'var(--sf-l)', border: 'rgba(232,147,10,.25)',text: 'var(--sf-d)' },
    rose:    { bg: 'var(--rs-l)', border: 'rgba(196,75,108,.2)', text: 'var(--rs-d)' },
  }
  const c = colors[color] ?? colors.teal
  return (
    <div style={{
      background: c.bg, border: `1px solid ${c.border}`,
      borderRadius: 'var(--r-md)', padding: '14px 16px',
      fontSize: 13, color: c.text, lineHeight: 1.65,
    }}>
      {icon && <span style={{ marginRight: 6 }}>{icon}</span>}
      {children}
    </div>
  )
}

/* ── Deadline badge ── */
export function DeadlineBadge({ daysLeft, deadline }) {
  const label = new Date(deadline).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
  const urgent = daysLeft <= 7
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: 'var(--cr)', borderRadius: 'var(--r-sm)',
      padding: '9px 14px', margin: '8px 0',
    }}>
      <span style={{ fontSize: 13, color: 'var(--gy)' }}>📅 Deadline: {label}</span>
      <span style={{
        fontSize: 13, fontWeight: 700,
        color: urgent ? 'var(--rs)' : 'var(--tl)',
      }}>
        {daysLeft === 0 ? '🔴 Last Day!' :
         daysLeft <= 3 ? `🔴 Only ${daysLeft} days left!` :
         daysLeft <= 7 ? `🟡 ${daysLeft} days left` :
                         `✅ ${daysLeft} days left`}
      </span>
    </div>
  )
}

/* ── Progress bar ── */
export function ProgressBar({ value, max, color = 'var(--tl)' }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div style={{
      height: 6, background: 'var(--br)', borderRadius: 3, overflow: 'hidden',
    }}>
      <div style={{
        height: '100%', width: `${pct}%`,
        background: color, borderRadius: 3,
        transition: 'width 0.5s ease',
      }} />
    </div>
  )
}
