// ─────────────────────────────────────────────
//  HomePage
// ─────────────────────────────────────────────
import { ALL_SKILLS, EDUCATION_OPTIONS } from '../data/data.js'
import { Btn, StatBlock } from './UI.jsx'

const FEATURES = [
  {
    icon: '🎯',
    title: 'Skill-Based Job Matching',
    desc: 'Enter your skills and get matched with verified, women-friendly job openings instantly.',
    color: 'var(--sf)',
  },
  {
    icon: '🗺️',
    title: 'Step-by-Step Apply Guide',
    desc: 'Never confused about how to apply. Every job has a clear, simple application walkthrough.',
    color: 'var(--tl)',
  },
  {
    icon: '💬',
    title: 'AI Helper in Your Language',
    desc: 'Ask anything in Tamil, Hindi, or English — our AI explains every step in simple words.',
    color: 'var(--rs)',
  },
  {
    icon: '📄',
    title: 'Resume Builder',
    desc: 'Fill a simple form and your professional resume is auto-built and ready to download.',
    color: '#4C5BB5',
  },
  {
    icon: '🎤',
    title: 'Mock Interview Practice',
    desc: 'Practice real interview questions with AI feedback. Build confidence before the big day.',
    color: '#2E7D32',
  },
  {
    icon: '🏠',
    title: 'Women-Friendly Filters',
    desc: 'Filter for remote, flexible timing, and certified women-friendly workplaces easily.',
    color: '#7B3F9E',
  },
]

const TESTIMONIALS = [
  {
    name: 'Meenakshi R.',
    role: 'Home Chef → Catering Supervisor',
    city: 'Chennai',
    quote: 'I never knew how to apply online. ShaktiJobs showed me every step in Tamil. Now I earn ₹28,000 per month!',
    avatar: '👩‍🍳',
  },
  {
    name: 'Priya S.',
    role: 'Housewife → Online Tutor',
    city: 'Coimbatore',
    quote: 'I was at home for 6 years after marriage. ShaktiJobs matched my teaching skills to an online job. I teach from home now!',
    avatar: '👩‍🏫',
  },
  {
    name: 'Lakshmi D.',
    role: 'Tailor → Fashion Designer',
    city: 'Madurai',
    quote: 'The AI chatbot explained in Tamil how to upload my resume. Within 2 weeks I got a call from a Coimbatore company.',
    avatar: '👩‍🎨',
  },
]

export default function HomePage({ selectedSkills, toggleSkill, education, setEducation, city, setCity, onSearch }) {
  return (
    <div>
      <style>{`
        .hero {
          padding: 64px 28px 52px;
          background: linear-gradient(150deg, #FDF5E8 0%, #FEF0D5 45%, #E8F8F5 80%, #E0F2F2 100%);
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .hero::before {
          content: '';
          position: absolute; top: -60px; right: -80px;
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(232,147,10,.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero::after {
          content: '';
          position: absolute; bottom: -60px; left: -80px;
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(11,117,117,.07) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 6px 18px;
          background: var(--sf-l); border: 1px solid rgba(232,147,10,.3);
          border-radius: var(--r-full);
          font-size: 13px; font-weight: 600; color: var(--sf-d);
          margin-bottom: 24px;
          animation: fadeUp .4s ease both;
        }
        .hero-h1 {
          font-family: var(--font-display);
          font-size: clamp(28px, 5vw, 52px);
          font-weight: 700; line-height: 1.15;
          color: var(--dk); margin-bottom: 16px;
          animation: fadeUp .4s .08s ease both;
        }
        .hero-h1 em { color: var(--tl); font-style: normal; }
        .hero-sub {
          font-size: 17px; color: var(--gy);
          max-width: 500px; margin: 0 auto 40px;
          line-height: 1.65;
          animation: fadeUp .4s .16s ease both;
        }

        /* Search card */
        .scard {
          background: var(--wh);
          border: 1px solid var(--br);
          border-radius: var(--r-xl);
          padding: 32px;
          max-width: 780px;
          margin: 0 auto;
          box-shadow: var(--shadow-lg);
          animation: fadeUp .4s .22s ease both;
          position: relative; z-index: 1;
          text-align: left;
        }
        .scard-label {
          display: flex; align-items: center; gap: 8px;
          font-size: 11px; font-weight: 800;
          text-transform: uppercase; letter-spacing: .1em;
          color: var(--gy); margin-bottom: 14px;
        }
        .scard-label span {
          background: var(--tl); color: #fff;
          width: 20px; height: 20px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 11px;
        }
        .skills-grid {
          display: flex; flex-wrap: wrap; gap: 8px;
          margin-bottom: 28px;
        }
        .skill-chip {
          padding: 8px 16px;
          border-radius: var(--r-full);
          border: 1.5px solid var(--br);
          background: var(--wh);
          cursor: pointer;
          font-family: var(--font-body);
          font-size: 14px; font-weight: 500;
          color: var(--gy);
          transition: all var(--t-fast);
        }
        .skill-chip:hover { border-color: var(--sf); color: var(--sf-d); background: var(--sf-l); }
        .skill-chip.on {
          border-color: var(--sf); background: var(--sf); color: #fff;
          box-shadow: 0 2px 8px rgba(232,147,10,.3);
        }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 22px; }
        .form-group label {
          display: block; font-size: 12px; font-weight: 700;
          color: var(--gy); text-transform: uppercase;
          letter-spacing: .07em; margin-bottom: 6px;
        }
        .form-group select,
        .form-group input {
          width: 100%; padding: 11px 14px;
          border: 1.5px solid var(--br); border-radius: var(--r-sm);
          font-family: var(--font-body); font-size: 14px; color: var(--dk);
          background: var(--wh); outline: none;
          transition: border-color var(--t-fast);
        }
        .form-group select:focus,
        .form-group input:focus { border-color: var(--tl); }
        .search-btn {
          width: 100%; padding: 16px 28px;
          background: linear-gradient(135deg, var(--tl) 0%, var(--tl-d) 100%);
          color: #fff; border: none; border-radius: var(--r-md);
          font-family: var(--font-display);
          font-size: 18px; font-weight: 600;
          cursor: pointer; letter-spacing: .01em;
          transition: all var(--t-med);
          box-shadow: 0 4px 16px rgba(11,117,117,.28);
        }
        .search-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 22px rgba(11,117,117,.38);
        }
        .selected-count {
          text-align: center; font-size: 13px; color: var(--tl);
          font-weight: 600; margin-bottom: 14px;
        }

        /* Stats */
        .stats-row {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          max-width: 860px; margin: 52px auto 0;
          padding: 0 28px;
        }

        /* Features */
        .feat-section {
          max-width: 980px; margin: 60px auto 0; padding: 0 28px;
        }
        .feat-section-title {
          font-family: var(--font-display);
          font-size: 30px; font-weight: 700;
          text-align: center; color: var(--dk); margin-bottom: 8px;
        }
        .feat-section-sub {
          text-align: center; color: var(--gy); font-size: 15px; margin-bottom: 36px;
        }
        .feat-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;
        }
        .feat-card {
          background: var(--wh); border: 1px solid var(--br);
          border-radius: var(--r-lg); padding: 24px;
          transition: all var(--t-med);
        }
        .feat-card:hover {
          transform: translateY(-3px); box-shadow: var(--shadow-md);
        }
        .feat-icon {
          width: 48px; height: 48px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 24px; margin-bottom: 14px;
        }
        .feat-title { font-size: 15px; font-weight: 700; color: var(--dk); margin-bottom: 6px; }
        .feat-desc  { font-size: 13px; color: var(--gy); line-height: 1.6; }

        /* Testimonials */
        .testi-section {
          max-width: 980px; margin: 60px auto 0; padding: 0 28px;
        }
        .testi-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;
        }
        .testi-card {
          background: var(--wh); border: 1px solid var(--br);
          border-radius: var(--r-lg); padding: 22px;
          position: relative;
        }
        .testi-quote {
          font-size: 13px; color: var(--gy); line-height: 1.7;
          font-style: italic; margin-bottom: 16px;
        }
        .testi-quote::before { content: '"'; font-size: 32px; color: var(--tl-l); float: left; margin-right: 4px; line-height: 1; }
        .testi-profile { display: flex; align-items: center; gap: 10px; }
        .testi-avatar  { font-size: 30px; }
        .testi-name    { font-size: 13px; font-weight: 700; color: var(--dk); }
        .testi-role    { font-size: 11px; color: var(--tl); font-weight: 600; margin-top: 1px; }
        .testi-city    { font-size: 11px; color: var(--gy); }

        /* Footer CTA */
        .footer-cta {
          max-width: 640px; margin: 60px auto 70px; padding: 0 28px;
          text-align: center;
        }
        .footer-cta h3 {
          font-family: var(--font-display); font-size: 26px;
          color: var(--dk); margin-bottom: 10px;
        }
        .footer-cta p { color: var(--gy); font-size: 14px; margin-bottom: 24px; }

        @media (max-width: 700px) {
          .hero { padding: 40px 18px 36px; }
          .scard { padding: 22px 18px; }
          .form-row { grid-template-columns: 1fr; }
          .stats-row { grid-template-columns: repeat(2,1fr); padding: 0 18px; }
          .feat-grid, .testi-grid { grid-template-columns: 1fr; }
          .feat-section, .testi-section { padding: 0 18px; }
        }
      `}</style>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-badge">
          <span>✦</span> Empowering Women Across India 🌸
        </div>
        <h1 className="hero-h1">
          Find Your Perfect Job<br />Based on Your <em>Skills</em>
        </h1>
        <p className="hero-sub">
          Tell us what you know — cooking, teaching, coding, tailoring, or anything else —
          and we match you with the right job, then guide you to apply in your own language.
        </p>

        {/* Search Card */}
        <div className="scard">
          <div className="scard-label">
            <span>1</span>
            Select Your Skills (choose all that apply)
          </div>
          <div className="skills-grid">
            {ALL_SKILLS.map(skill => (
              <button
                key={skill}
                className={`skill-chip${selectedSkills.includes(skill) ? ' on' : ''}`}
                onClick={() => toggleSkill(skill)}
              >
                {selectedSkills.includes(skill) ? '✓ ' : ''}{skill}
              </button>
            ))}
          </div>

          {selectedSkills.length > 0 && (
            <div className="selected-count">
              ✓ {selectedSkills.length} skill{selectedSkills.length > 1 ? 's' : ''} selected:{' '}
              {selectedSkills.join(', ')}
            </div>
          )}

          <div className="scard-label" style={{ marginTop: 4 }}>
            <span>2</span>
            Your Background (optional)
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Education Level</label>
              <select value={education} onChange={e => setEducation(e.target.value)}>
                <option value="">Select your education</option>
                {EDUCATION_OPTIONS.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Your City / District</label>
              <input
                placeholder="e.g. Chennai, Coimbatore, Trichy, Salem..."
                value={city}
                onChange={e => setCity(e.target.value)}
              />
            </div>
          </div>

          <button className="search-btn" onClick={onSearch}>
            {selectedSkills.length > 0
              ? `Find Jobs for My ${selectedSkills.length} Skill${selectedSkills.length > 1 ? 's' : ''} →`
              : 'Show All 16 Available Jobs →'}
          </button>
        </div>
      </section>

      {/* ── Stats ── */}
      <div className="stats-row">
        {[
          ['500+',  'Women Placed',        'var(--tl)'],
          ['16',    'Job Categories',      'var(--sf)'],
          ['3',     'Languages Supported', 'var(--rs)'],
          ['100%',  'Free to Use',         '#4C5BB5' ],
        ].map(([n, l, c]) => (
          <StatBlock key={l} number={n} label={l} color={c} />
        ))}
      </div>

      {/* ── Features ── */}
      <section className="feat-section">
        <h2 className="feat-section-title">Everything You Need to Succeed</h2>
        <p className="feat-section-sub">Six powerful tools, all free, all in one place.</p>
        <div className="feat-grid">
          {FEATURES.map(f => (
            <div className="feat-card" key={f.title}>
              <div className="feat-icon" style={{ background: f.color + '18' }}>
                <span>{f.icon}</span>
              </div>
              <div className="feat-title">{f.title}</div>
              <div className="feat-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="testi-section" style={{ marginTop: 60 }}>
        <h2 className="feat-section-title">Real Women, Real Success Stories</h2>
        <p className="feat-section-sub">Join thousands who found their dream jobs through ShaktiJobs.</p>
        <div className="testi-grid">
          {TESTIMONIALS.map(t => (
            <div className="testi-card" key={t.name}>
              <p className="testi-quote">{t.quote}</p>
              <div className="testi-profile">
                <span className="testi-avatar">{t.avatar}</span>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                  <div className="testi-city">📍 {t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer CTA ── */}
      <div className="footer-cta">
        <h3>Ready to Find Your Job? 🌸</h3>
        <p>
          Join thousands of women across India who found financial independence
          through ShaktiJobs. It's free, simple, and available in Tamil, Hindi, and English.
        </p>
        <Btn size="lg" onClick={onSearch} style={{ marginRight: 12 }}>
          🔍 Browse All Jobs
        </Btn>
        <Btn size="lg" variant="secondary">
          💬 Chat with AI Helper
        </Btn>
      </div>
    </div>
  )
}
