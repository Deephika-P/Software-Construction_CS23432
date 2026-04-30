// ─────────────────────────────────────────────
//  Navbar
// ─────────────────────────────────────────────

const NAV_ITEMS = [
  { id: 'home',      icon: '🏠', label: 'Home'      },
  { id: 'jobs',      icon: '🔍', label: 'Find Jobs'  },
  { id: 'chat',      icon: '💬', label: 'AI Helper'  },
  { id: 'resume',    icon: '📄', label: 'Resume'     },
  { id: 'interview', icon: '🎤', label: 'Practice'   },
]

export default function Navbar({ page, setPage }) {
  return (
    <>
      <style>{`
        .nav-wrap {
          background: var(--wh);
          border-bottom: 1px solid var(--br);
          padding: 0 28px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: var(--shadow-sm);
        }
        .brand {
          display: flex; align-items: center; gap: 10px; cursor: pointer;
        }
        .brand-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, var(--sf) 0%, var(--sf-d) 100%);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-size: 18px;
          box-shadow: 0 2px 8px rgba(232,147,10,.35);
        }
        .brand-name {
          font-family: var(--font-display);
          font-size: 21px; font-weight: 700; color: var(--dk);
          letter-spacing: -.01em;
        }
        .brand-name em { color: var(--tl); font-style: normal; }
        .brand-tag {
          font-size: 10px; color: var(--gy); margin-top: -2px; display: block;
          font-weight: 500; letter-spacing: .04em;
        }
        .nav-links { display: flex; gap: 2px; }
        .nav-btn {
          padding: 8px 14px;
          border-radius: 8px;
          border: none;
          background: transparent;
          cursor: pointer;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 500;
          color: var(--gy);
          display: flex; align-items: center; gap: 6px;
          transition: all var(--t-fast);
          white-space: nowrap;
        }
        .nav-btn:hover { background: var(--sf-l); color: var(--sf-d); }
        .nav-btn.active {
          background: var(--tl); color: #fff;
          box-shadow: 0 2px 8px rgba(11,117,117,.28);
        }
        .mobile-bottom-nav {
          display: none;
          position: fixed; bottom: 0; left: 0; right: 0;
          background: var(--wh);
          border-top: 1px solid var(--br);
          padding: 8px 0 env(safe-area-inset-bottom, 8px);
          z-index: 100;
          box-shadow: 0 -2px 12px rgba(0,0,0,.06);
        }
        .mobile-nav-inner {
          display: flex; justify-content: space-around; align-items: center;
        }
        .mob-btn {
          display: flex; flex-direction: column; align-items: center;
          gap: 3px; padding: 6px 10px; border: none;
          background: transparent; cursor: pointer; border-radius: 8px;
          font-family: var(--font-body);
        }
        .mob-icon { font-size: 20px; line-height: 1; }
        .mob-label { font-size: 10px; font-weight: 600; color: var(--gy); }
        .mob-btn.active .mob-label { color: var(--tl); }
        .mob-btn.active .mob-icon { filter: drop-shadow(0 0 3px rgba(11,117,117,.4)); }

        @media(max-width: 700px) {
          .nav-links { display: none; }
          .mobile-bottom-nav { display: block; }
          body { padding-bottom: 72px; }
        }
      `}</style>

      <nav className="nav-wrap">
        <div className="brand" onClick={() => setPage('home')}>
          <div className="brand-icon">✦</div>
          <div>
            <span className="brand-name">Shakti<em>Jobs</em></span>
            <span className="brand-tag">Smart Job Navigator for Women</span>
          </div>
        </div>

        <div className="nav-links">
          {NAV_ITEMS.map(({ id, icon, label }) => (
            <button
              key={id}
              className={`nav-btn${page === id ? ' active' : ''}`}
              onClick={() => setPage(id)}
            >
              <span>{icon}</span> {label}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile bottom nav */}
      <div className="mobile-bottom-nav">
        <div className="mobile-nav-inner">
          {NAV_ITEMS.map(({ id, icon, label }) => (
            <button
              key={id}
              className={`mob-btn${page === id ? ' active' : ''}`}
              onClick={() => setPage(id)}
            >
              <span className="mob-icon">{icon}</span>
              <span className="mob-label">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
