// ─────────────────────────────────────────────
//  JobsPage  ·  JobCard  ·  GuidePage
// ─────────────────────────────────────────────
import { useState } from 'react'
import { Tag, DeadlineBadge, Callout, StatBlock, Btn } from './UI.jsx'

// ── helpers ──
const daysLeft = deadline =>
  Math.max(0, Math.ceil((new Date(deadline) - Date.now()) / 86_400_000))

// ═══════════════════════════════════
//  GUIDE PAGE (full page, no modal)
// ═══════════════════════════════════
export function GuidePage({ job, onBack }) {
  const dl = daysLeft(job.deadline)
  const [checked, setChecked] = useState({})
  const toggle = i => setChecked(p => ({ ...p, [i]: !p[i] }))
  const done = Object.values(checked).filter(Boolean).length

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '28px 22px' }}>
      <style>{`
        .guide-back {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 8px 14px; border: 1px solid var(--br);
          border-radius: var(--r-sm); background: var(--wh);
          font-family: var(--font-body); font-size: 13px;
          color: var(--gy); cursor: pointer; margin-bottom: 22px;
          transition: all var(--t-fast);
        }
        .guide-back:hover { background: var(--cr); border-color: var(--tl); color: var(--tl); }
        .guide-card {
          background: var(--wh); border: 1px solid var(--br);
          border-radius: var(--r-xl); padding: 32px;
          box-shadow: var(--shadow-md);
        }
        .guide-title {
          font-family: var(--font-display);
          font-size: 22px; font-weight: 700; color: var(--dk);
          margin-bottom: 4px;
        }
        .guide-company { font-size: 14px; color: var(--gy); margin-bottom: 16px; }
        .progress-row {
          display: flex; align-items: center; gap: 12px;
          margin: 18px 0;
        }
        .progress-bar-wrap { flex: 1; height: 8px; background: var(--br); border-radius: 4px; overflow: hidden; }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--tl), var(--sf));
          border-radius: 4px;
          transition: width .4s ease;
        }
        .step-list { list-style: none; margin: 20px 0; }
        .step-item {
          display: flex; gap: 14px; align-items: flex-start;
          padding: 14px; border-radius: var(--r-md);
          margin-bottom: 10px;
          border: 1.5px solid var(--br);
          background: var(--wh);
          cursor: pointer;
          transition: all var(--t-fast);
        }
        .step-item:hover { border-color: var(--tl); background: var(--tl-l); }
        .step-item.done { border-color: var(--tl); background: var(--tl-l); opacity: .85; }
        .step-num {
          width: 32px; height: 32px; flex-shrink: 0;
          background: var(--tl); color: #fff;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 700;
        }
        .step-num.done { background: #2E7D32; }
        .step-icon { font-size: 18px; flex-shrink: 0; margin-top: 5px; }
        .step-text { font-size: 14px; color: var(--dk); line-height: 1.65; padding-top: 4px; }
        .step-text.done { text-decoration: line-through; color: var(--gy); }
        .reqs-grid { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }
        .course-link {
          display: flex; align-items: center; gap: 10px;
          padding: 13px 16px;
          background: var(--sf-l); border: 1px solid rgba(232,147,10,.3);
          border-radius: var(--r-md); margin: 8px 0;
          text-decoration: none; transition: all var(--t-fast);
        }
        .course-link:hover { background: var(--sf-l); border-color: var(--sf); transform: translateX(2px); }
        .course-link-text { font-size: 14px; font-weight: 600; color: var(--sf-d); }
        .course-link-sub  { font-size: 11px; color: var(--gy); }
        .miss-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; }
        .section-label {
          font-size: 11px; font-weight: 800;
          text-transform: uppercase; letter-spacing: .1em;
          color: var(--gy); margin: 20px 0 10px;
          display: flex; align-items: center; gap: 7px;
        }
        .section-label::after {
          content: ''; flex: 1; height: 1px; background: var(--br);
        }
        @media(max-width:600px) { .guide-card { padding: 22px 16px; } }
      `}</style>

      <button className="guide-back" onClick={onBack}>← Back to Jobs</button>

      <div className="guide-card">
        <div className="guide-title">{job.title}</div>
        <div className="guide-company">
          🏢 {job.company} &nbsp;·&nbsp; 📍 {job.location} &nbsp;·&nbsp; 💰 {job.salary}
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
          <Tag color="saffron">{job.type}</Tag>
          {job.remote && <Tag color="teal">🏠 Remote / WFH</Tag>}
          {job.flexible && <Tag color="indigo">⏰ Flexible Hours</Tag>}
          {job.womenFriendly && <Tag color="rose">♀ Women-Friendly</Tag>}
        </div>

        <DeadlineBadge daysLeft={dl} deadline={job.deadline} />

        {/* Progress */}
        <div className="progress-row">
          <span style={{ fontSize: 13, color: 'var(--gy)', whiteSpace: 'nowrap' }}>
            {done} / {job.steps.length} steps done
          </span>
          <div className="progress-bar-wrap">
            <div className="progress-fill" style={{ width: `${(done / job.steps.length) * 100}%` }} />
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--tl)', whiteSpace: 'nowrap' }}>
            {Math.round((done / job.steps.length) * 100)}%
          </span>
        </div>

        {done === job.steps.length && done > 0 && (
          <Callout color="teal" icon="🎉">
            <strong>Congratulations! You've completed all steps.</strong> Your application should be submitted now.
            Keep this tab open and follow up with the company after 3–5 working days if you don't hear back.
          </Callout>
        )}

        {/* Steps */}
        <div className="section-label">📋 Step-by-Step Application Guide — click each step when done</div>
        <ul className="step-list">
          {job.steps.map((step, i) => (
            <li
              key={i}
              className={`step-item${checked[i] ? ' done' : ''}`}
              onClick={() => toggle(i)}
            >
              <div className={`step-num${checked[i] ? ' done' : ''}`}>
                {checked[i] ? '✓' : i + 1}
              </div>
              <div className="step-icon">{step.icon}</div>
              <div className={`step-text${checked[i] ? ' done' : ''}`}>{step.text}</div>
            </li>
          ))}
        </ul>

        {/* Requirements */}
        <div className="section-label">✅ Basic Requirements</div>
        <div className="reqs-grid">
          {job.requirements.map(r => (
            <Tag key={r} color="green">{r}</Tag>
          ))}
        </div>

        {/* Missing skills */}
        {job.missingSkills.length > 0 && (
          <>
            <div className="section-label">⚡ Boost Your Application — Learn These Skills</div>
            <div className="miss-tags">
              {job.missingSkills.map(s => <Tag key={s} color="rose">{s}</Tag>)}
            </div>
          </>
        )}

        {/* Courses */}
        {job.courses.length > 0 && (
          <>
            <div className="section-label">📚 Recommended Free Courses</div>
            {job.courses.map(c => (
              <a key={c.name} href={c.url} target="_blank" rel="noreferrer" className="course-link">
                <span style={{ fontSize: 22 }}>🎓</span>
                <div>
                  <div className="course-link-text">{c.name}</div>
                  <div className="course-link-sub">Free online course · Click to open</div>
                </div>
                <span style={{ marginLeft: 'auto', color: 'var(--sf-d)' }}>→</span>
              </a>
            ))}
          </>
        )}

        {/* Insider tip */}
        {job.tip && (
          <div style={{ marginTop: 20 }}>
            <Callout color="saffron" icon="💡">
              <strong>Insider Tip:</strong> {job.tip}
            </Callout>
          </div>
        )}

        <div style={{ marginTop: 20 }}>
          <Callout color="teal" icon="💬">
            <strong>Need more help?</strong> Open the <strong>AI Helper</strong> tab and ask anything
            in Tamil, Hindi, or English — our AI explains every step in simple language!
          </Callout>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════
//  JOB CARD
// ═══════════════════════════════════
function JobCard({ job, onGuide }) {
  const [expanded, setExpanded] = useState(false)
  const dl = daysLeft(job.deadline)

  return (
    <div style={{
      background: 'var(--wh)', border: '1px solid var(--br)',
      borderRadius: 'var(--r-lg)', padding: '22px 24px',
      transition: 'all var(--t-med)',
      boxShadow: expanded ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      borderColor: expanded ? 'rgba(232,147,10,.4)' : 'var(--br)',
    }}>
      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--dk)' }}>
            {job.title}
          </div>
          <div style={{ fontSize: 13, color: 'var(--gy)', marginTop: 2 }}>
            🏢 {job.company}
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--tl)' }}>{job.salary}</div>
          <div style={{ fontSize: 12, color: 'var(--gy)', marginTop: 2 }}>📍 {job.location}</div>
        </div>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, margin: '8px 0' }}>
        <Tag color="saffron">{job.type}</Tag>
        {job.remote && <Tag color="teal">🏠 WFH / Remote</Tag>}
        {job.flexible && <Tag color="indigo">⏰ Flexible</Tag>}
        {job.womenFriendly && <Tag color="rose">♀ Women-Friendly</Tag>}
      </div>

      {/* Description */}
      <p style={{ fontSize: 14, color: 'var(--gy)', lineHeight: 1.65, margin: '10px 0' }}>
        {job.desc}
      </p>

      <DeadlineBadge daysLeft={dl} deadline={job.deadline} />

      {/* Missing skills */}
      {job.missingSkills.length > 0 && (
        <div style={{ margin: '10px 0' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--rs)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 6 }}>
            ⚡ Add these skills to strengthen your application:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {job.missingSkills.map(s => <Tag key={s} color="rose">{s}</Tag>)}
          </div>
        </div>
      )}

      {/* Expanded: requirements + tip */}
      {expanded && (
        <div style={{ animation: 'fadeIn .2s ease', marginTop: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--gy)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 7 }}>
            ✅ Requirements:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
            {job.requirements.map(r => <Tag key={r} color="green">{r}</Tag>)}
          </div>
          {job.tip && (
            <Callout color="saffron" icon="💡">
              <strong>Tip:</strong> {job.tip}
            </Callout>
          )}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: 9, marginTop: 14, flexWrap: 'wrap' }}>
        <Btn onClick={() => onGuide(job)}>
          📋 How to Apply — Step-by-Step
        </Btn>
        <Btn variant="ghost" onClick={() => setExpanded(e => !e)}>
          {expanded ? '▲ Less Info' : '▼ More Info'}
        </Btn>
        {job.courses.map(c => (
          <a key={c.name} href={c.url} target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '10px 16px', borderRadius: 'var(--r-sm)',
            border: '1.5px solid var(--sf)', color: 'var(--sf-d)',
            background: 'var(--sf-l)', fontSize: 13, fontWeight: 600,
            textDecoration: 'none', transition: 'all var(--t-fast)',
          }}>
            📚 Free Course
          </a>
        ))}
      </div>
    </div>
  )
}

// ═══════════════════════════════════
//  JOBS PAGE
// ═══════════════════════════════════
export function JobsPage({ jobs: allJobs, selectedSkills, onGuide }) {
  const [filters, setFilters] = useState({ remote: false, flexible: false, womenFriendly: false })
  const [search,  setSearch]  = useState('')
  const [sortBy,  setSortBy]  = useState('deadline')

  const togF = k => setFilters(p => ({ ...p, [k]: !p[k] }))

  const filtered = allJobs
    .filter(j => {
      if (filters.remote       && !j.remote)        return false
      if (filters.flexible     && !j.flexible)      return false
      if (filters.womenFriendly && !j.womenFriendly) return false
      if (search) {
        const q = search.toLowerCase()
        return j.title.toLowerCase().includes(q) ||
               j.type.toLowerCase().includes(q) ||
               j.company.toLowerCase().includes(q) ||
               j.skills.some(s => s.toLowerCase().includes(q))
      }
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'deadline') return new Date(a.deadline) - new Date(b.deadline)
      if (sortBy === 'salary')   return b.salary.localeCompare(a.salary)
      return 0
    })

  const remoteCount    = filtered.filter(j => j.remote).length
  const flexCount      = filtered.filter(j => j.flexible).length
  const urgentCount    = filtered.filter(j => daysLeft(j.deadline) <= 7).length

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: '28px 22px' }}>
      <style>{`
        .jobs-header { margin-bottom: 22px; }
        .filter-row { display: flex; flex-wrap: wrap; gap: 9px; align-items: center; margin-bottom: 18px; }
        .filter-chip {
          display: flex; align-items: center; gap: 6px;
          padding: 8px 14px; border-radius: var(--r-full);
          border: 1.5px solid var(--br); background: var(--wh);
          cursor: pointer; font-family: var(--font-body);
          font-size: 13px; font-weight: 500; color: var(--gy);
          transition: all var(--t-fast);
        }
        .filter-chip:hover { border-color: var(--tl); }
        .filter-chip.on { border-color: var(--tl); background: var(--tl); color: #fff; }
        .filter-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
        .search-bar {
          width: 100%; padding: 11px 16px 11px 40px;
          border: 1.5px solid var(--br); border-radius: var(--r-md);
          font-family: var(--font-body); font-size: 14px; color: var(--dk);
          outline: none; background: var(--wh);
          transition: border-color var(--t-fast);
          margin-bottom: 18px;
        }
        .search-bar:focus { border-color: var(--tl); }
        .search-wrap { position: relative; }
        .search-icon {
          position: absolute; left: 13px; top: 50%;
          transform: translateY(-50%); font-size: 16px; pointer-events: none;
        }
        .sort-select {
          padding: 8px 12px; border: 1.5px solid var(--br);
          border-radius: var(--r-sm); background: var(--wh);
          font-family: var(--font-body); font-size: 13px; color: var(--gy);
          cursor: pointer; outline: none;
        }
        .job-list { display: flex; flex-direction: column; gap: 14px; }
        .empty-state {
          text-align: center; padding: 60px 20px;
          background: var(--wh); border: 1px solid var(--br);
          border-radius: var(--r-xl);
        }
        .stats-strip { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-bottom: 22px; }
        @media(max-width:600px) { .stats-strip { grid-template-columns: repeat(2,1fr); } }
      `}</style>

      <div className="jobs-header">
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, color: 'var(--dk)' }}>
          Job Opportunities for Women
        </h1>
        <p style={{ color: 'var(--gy)', fontSize: 14, marginTop: 4 }}>
          {selectedSkills.length > 0
            ? `Showing jobs matching: ${selectedSkills.join(', ')}`
            : 'All verified women-friendly job listings'}
        </p>
      </div>

      {/* Stats strip */}
      <div className="stats-strip">
        <StatBlock number={filtered.length}    label="Jobs Found"       color="var(--tl)" />
        <StatBlock number={remoteCount}         label="Remote / WFH"     color="var(--sf)" />
        <StatBlock number={flexCount}           label="Flexible Hours"   color="#4C5BB5"   />
        <StatBlock number={urgentCount}         label="Closing This Week" color="var(--rs)" />
      </div>

      {/* Search */}
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="search-bar"
          placeholder="Search by job title, skill, type, or company..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Filters */}
      <div className="filter-row">
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gy)' }}>Filter:</span>
        {[
          ['remote',       '🏠 Remote / WFH'],
          ['flexible',     '⏰ Flexible Hours'],
          ['womenFriendly','♀ Women-Friendly'],
        ].map(([k, label]) => (
          <button key={k} className={`filter-chip${filters[k] ? ' on' : ''}`} onClick={() => togF(k)}>
            <span className="filter-dot" /> {label}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--gy)' }}>Sort by:</span>
        <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="deadline">Deadline (Soonest first)</option>
          <option value="salary">Salary</option>
        </select>
      </div>

      {/* Job list */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 48, marginBottom: 14 }}>🔍</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--dk)', marginBottom: 6 }}>
            No jobs match your current filters
          </h3>
          <p style={{ color: 'var(--gy)', fontSize: 14 }}>
            Try removing filters or searching with different keywords.
          </p>
        </div>
      ) : (
        <div className="job-list">
          {filtered.map(job => (
            <JobCard key={job.id} job={job} onGuide={onGuide} />
          ))}
        </div>
      )}
    </div>
  )
}
