// ─────────────────────────────────────────────
//  ResumePage — Resume Builder + Live Preview
// ─────────────────────────────────────────────
import { useState } from 'react'
import { Btn, Callout } from './UI.jsx'
import { useClaude } from '../hooks/useClaude.js'
import { Spinner } from './UI.jsx'

const EMPTY = {
  name: '', phone: '', email: '', city: '', linkedin: '',
  objective: '',
  edu: '', institution: '', eduYear: '', percentage: '',
  skills: '',
  exp1Title: '', exp1Company: '', exp1Period: '', exp1Desc: '',
  exp2Title: '', exp2Company: '', exp2Period: '', exp2Desc: '',
  languages: 'Tamil, English',
  certifications: '',
  hobbies: '',
  references: 'Available on request',
}

function Field({ label, value, onChange, placeholder, multiline = false, half = false, type = 'text' }) {
  const style = {
    width: '100%', padding: '10px 13px',
    border: '1.5px solid var(--br)', borderRadius: 'var(--r-sm)',
    fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--dk)',
    outline: 'none', transition: 'border-color .2s',
    resize: multiline ? 'vertical' : 'none',
    minHeight: multiline ? 80 : 'auto',
  }
  return (
    <div style={{ marginBottom: 13, flex: half ? 1 : 'unset' }}>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 800, color: 'var(--gy)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 5 }}>
        {label}
      </label>
      {multiline
        ? <textarea style={style} value={value} onChange={onChange} placeholder={placeholder}
            onFocus={e => e.target.style.borderColor = 'var(--tl)'}
            onBlur={e  => e.target.style.borderColor = 'var(--br)'} />
        : <input type={type} style={style} value={value} onChange={onChange} placeholder={placeholder}
            onFocus={e => e.target.style.borderColor = 'var(--tl)'}
            onBlur={e  => e.target.style.borderColor = 'var(--br)'} />
      }
    </div>
  )
}

function SecLabel({ children }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 800, textTransform: 'uppercase',
      letterSpacing: '.1em', color: 'var(--gy)',
      display: 'flex', alignItems: 'center', gap: 8,
      margin: '20px 0 12px',
    }}>
      {children}
      <span style={{ flex: 1, height: 1, background: 'var(--br)' }} />
    </div>
  )
}

// ── PDF/text builder ──
function buildResumeText(f) {
  const lines = []
  const push = (...args) => args.forEach(a => a && lines.push(a))
  const line = (char = '─', len = 60) => lines.push(char.repeat(len))

  push(
    (f.name || 'FULL NAME').toUpperCase(),
    [f.phone, f.email, f.city, f.linkedin].filter(Boolean).join(' | '),
  )
  line('═')

  if (f.objective) { push('', 'CAREER OBJECTIVE', f.objective) }

  push('', 'EDUCATION')
  push(`${f.edu}${f.institution ? ' — ' + f.institution : ''}${f.eduYear ? ' (' + f.eduYear + ')' : ''}${f.percentage ? ' | ' + f.percentage + '%' : ''}`)

  if (f.skills) { push('', 'SKILLS', f.skills) }

  const hasExp = f.exp1Title || f.exp1Company
  if (hasExp) {
    push('', 'WORK EXPERIENCE')
    if (f.exp1Title) push(`${f.exp1Title} — ${f.exp1Company}  [${f.exp1Period}]`, f.exp1Desc)
    if (f.exp2Title) push('', `${f.exp2Title} — ${f.exp2Company}  [${f.exp2Period}]`, f.exp2Desc)
  }

  if (f.certifications) { push('', 'CERTIFICATIONS & COURSES', f.certifications) }
  if (f.languages)      { push('', 'LANGUAGES KNOWN', f.languages) }
  if (f.hobbies)        { push('', 'INTERESTS & HOBBIES', f.hobbies) }

  push('', 'REFERENCES', f.references)
  push('', '═'.repeat(60))
  push('Resume created using ShaktiJobs — Smart Job Navigator for Women')

  return lines.join('\n')
}

export default function ResumePage({ selectedSkills }) {
  const [f, setF] = useState({ ...EMPTY, skills: selectedSkills.join(', ') })
  const [aiLoading, setAiLoading] = useState(false)
  const [aiDone,    setAiDone]    = useState(false)
  const { ask } = useClaude()

  const u = key => e => setF(p => ({ ...p, [key]: e.target.value }))

  const autoFillObjective = async () => {
    if (!f.skills && !f.edu) return
    setAiLoading(true)
    try {
      const reply = await ask({
        messages: [{ role: 'user', content: `Write a professional career objective (2 sentences) for a woman in India with these skills: ${f.skills || 'various skills'} and education: ${f.edu || 'school/college level'}. Be warm, confident, and practical. Output only the objective paragraph, nothing else.` }],
        system: 'You write professional resume career objectives for women job-seekers in India. Keep it to 2 confident, warm sentences. Output only the objective text.',
        maxTokens: 150,
      })
      setF(p => ({ ...p, objective: reply.trim() }))
      setAiDone(true)
    } catch { /* ignore */ }
    setAiLoading(false)
  }

  const download = () => {
    const text = buildResumeText(f)
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = `${(f.name || 'my').replace(/\s+/g, '_')}_resume.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const printResume = () => window.print()

  const hasContent = f.name || f.skills || f.objective

  return (
    <div style={{ maxWidth: 1160, margin: '0 auto', padding: '28px 22px' }}>
      <style>{`
        .resume-layout {
          display: grid; grid-template-columns: 1fr 1fr; gap: 24px;
        }
        .resume-panel {
          background: var(--wh); border: 1px solid var(--br);
          border-radius: var(--r-xl); padding: 28px; overflow-y: auto;
          max-height: calc(100vh - 120px);
        }
        .panel-title {
          font-family: var(--font-display); font-size: 19px; font-weight: 700;
          color: var(--dk); margin-bottom: 20px;
          display: flex; align-items: center; gap: 8px;
        }
        .half-row { display: flex; gap: 12px; }

        /* Resume Preview */
        .rv-paper {
          background: var(--wh); border: 1px solid var(--br);
          border-radius: var(--r-md); padding: 28px;
          min-height: 400px; font-family: Georgia, serif;
        }
        .rv-name { font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 700; color: var(--dk); }
        .rv-contact { font-size: 12px; color: var(--gy); margin-top: 5px; line-height: 1.7; }
        .rv-divider { height: 3px; background: linear-gradient(90deg, var(--tl), var(--sf)); border-radius: 2px; margin: 12px 0; }
        .rv-section { margin-bottom: 16px; }
        .rv-sec-title { font-family: var(--font-display); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .12em; color: var(--tl); margin-bottom: 6px; }
        .rv-text { font-size: 13px; color: var(--dk); line-height: 1.65; font-family: 'DM Sans',sans-serif; }
        .rv-skill-wrap { display: flex; flex-wrap: wrap; gap: 5px; }
        .rv-skill { padding: 3px 9px; background: var(--tl-l); color: var(--tl-d); border-radius: var(--r-full); font-size: 11px; font-weight: 600; font-family: 'DM Sans',sans-serif; }
        .rv-empty { color: var(--br); font-style: italic; font-size: 13px; font-family: 'DM Sans',sans-serif; }
        .rv-exp-title { font-weight: 700; font-size: 13px; font-family: 'DM Sans',sans-serif; color: var(--dk); }
        .rv-exp-company { font-size: 12px; color: var(--tl); font-family: 'DM Sans',sans-serif; }
        .rv-exp-period { font-size: 11px; color: var(--gy); font-family: 'DM Sans',sans-serif; }
        .rv-exp-desc { font-size: 12px; color: var(--gy); margin-top: 3px; line-height: 1.6; font-family: 'DM Sans',sans-serif; }

        .btn-row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px; }

        @media print {
          .resume-panel:first-child { display: none; }
          .resume-layout { display: block; }
          .rv-paper { border: none; padding: 0; }
          .btn-row { display: none; }
          .panel-title { display: none; }
        }
        @media(max-width: 768px) { .resume-layout { grid-template-columns: 1fr; } }
      `}</style>

      <div className="resume-layout">
        {/* ── Form ── */}
        <div className="resume-panel">
          <h2 className="panel-title">📄 Resume Builder</h2>

          <SecLabel>👤 Personal Information</SecLabel>
          <Field label="Full Name *" value={f.name} onChange={u('name')} placeholder="e.g. Meenakshi Rajan" />
          <div className="half-row">
            <Field label="Phone Number" value={f.phone} onChange={u('phone')} placeholder="+91 98765 43210" half />
            <Field label="Email Address" value={f.email} onChange={u('email')} placeholder="you@email.com" type="email" half />
          </div>
          <div className="half-row">
            <Field label="City / District" value={f.city} onChange={u('city')} placeholder="Chennai, Tamil Nadu" half />
            <Field label="LinkedIn / Portfolio (optional)" value={f.linkedin} onChange={u('linkedin')} placeholder="linkedin.com/in/yourname" half />
          </div>

          <SecLabel>🎯 Career Objective</SecLabel>
          <Field
            label="Career Objective (2–3 sentences about your goal)"
            value={f.objective} onChange={u('objective')} multiline
            placeholder="I am a dedicated and skilled professional seeking a position where I can apply my expertise in cooking and hospitality to contribute to a growing organization..."
          />
          <div style={{ marginBottom: 14 }}>
            <Btn
              variant="secondary" size="sm"
              onClick={autoFillObjective}
              disabled={aiLoading || (!f.skills && !f.edu)}
              style={{ fontSize: 12 }}
            >
              {aiLoading ? <><Spinner size={13} dark /> Generating...</> : '✨ Auto-generate with AI'}
            </Btn>
            {aiDone && <span style={{ fontSize: 12, color: 'var(--tl)', marginLeft: 10 }}>✓ AI objective added!</span>}
          </div>

          <SecLabel>🎓 Education</SecLabel>
          <Field label="Highest Qualification" value={f.edu} onChange={u('edu')} placeholder="e.g. B.Com, 12th (HSC), GNM Nursing, ITI Tailoring..." />
          <div className="half-row">
            <Field label="School / College" value={f.institution} onChange={u('institution')} placeholder="Institution name" half />
            <Field label="Year of Passing" value={f.eduYear} onChange={u('eduYear')} placeholder="2022" half />
          </div>
          <Field label="Percentage / Grade (optional)" value={f.percentage} onChange={u('percentage')} placeholder="72% or First Class" />

          <SecLabel>⚡ Skills</SecLabel>
          <Field
            label="Your Skills (comma-separated)"
            value={f.skills} onChange={u('skills')}
            placeholder="Cooking, MS Excel, Customer Service, Tally ERP, Time Management, Team Leadership..."
          />

          <SecLabel>💼 Work Experience (leave blank if Fresher)</SecLabel>
          <Field label="Job Title 1" value={f.exp1Title} onChange={u('exp1Title')} placeholder="Catering Supervisor" />
          <div className="half-row">
            <Field label="Company / Organization" value={f.exp1Company} onChange={u('exp1Company')} placeholder="ABC Catering Co." half />
            <Field label="Period" value={f.exp1Period} onChange={u('exp1Period')} placeholder="Jan 2022 – Dec 2023" half />
          </div>
          <Field label="Key Responsibilities" value={f.exp1Desc} onChange={u('exp1Desc')} multiline placeholder="Managed meal preparation for 50+ clients daily. Supervised a team of 5 helpers. Maintained FSSAI hygiene standards." />

          <Field label="Job Title 2 (if any)" value={f.exp2Title} onChange={u('exp2Title')} placeholder="Data Entry Operator" />
          <div className="half-row">
            <Field label="Company" value={f.exp2Company} onChange={u('exp2Company')} placeholder="XYZ Ltd" half />
            <Field label="Period" value={f.exp2Period} onChange={u('exp2Period')} placeholder="2020 – 2021" half />
          </div>
          <Field label="Key Responsibilities" value={f.exp2Desc} onChange={u('exp2Desc')} multiline placeholder="Entered 500+ records daily in MS Excel. Achieved 99.5% accuracy rate." />

          <SecLabel>📜 Certifications & Courses</SecLabel>
          <Field label="Certificates / Online Courses" value={f.certifications} onChange={u('certifications')} multiline placeholder="FSSAI Food Safety Certificate (2023), Google Digital Marketing Certificate, NSDC Tailoring Course..." />

          <SecLabel>🌐 Languages & Interests</SecLabel>
          <div className="half-row">
            <Field label="Languages Known" value={f.languages} onChange={u('languages')} placeholder="Tamil, Hindi, English" half />
            <Field label="Hobbies / Interests" value={f.hobbies} onChange={u('hobbies')} placeholder="Cooking, Reading, Gardening" half />
          </div>
          <Field label="References" value={f.references} onChange={u('references')} placeholder="Available on request" />

          <div className="btn-row">
            <Btn variant="saffron" onClick={download} fullWidth>
              ⬇ Download Resume (.txt)
            </Btn>
            <Btn variant="ghost" onClick={printResume}>
              🖨 Print
            </Btn>
          </div>

          <div style={{ marginTop: 16 }}>
            <Callout color="teal" icon="💡">
              <strong>Tip:</strong> After downloading, you can upload this .txt file to Naukri.com, LinkedIn, or any job portal. Or copy-paste into a Word document for easy formatting.
            </Callout>
          </div>
        </div>

        {/* ── Preview ── */}
        <div className="resume-panel no-print">
          <h2 className="panel-title">
            👁 Live Preview
            <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--gy)', marginLeft: 4 }}>
              — updates as you type
            </span>
          </h2>

          {hasContent ? (
            <div className="rv-paper">
              <div className="rv-name">{f.name || <span className="rv-empty">Your Name Here</span>}</div>
              {(f.phone || f.email || f.city) && (
                <div className="rv-contact">
                  {[f.phone, f.email, f.city, f.linkedin].filter(Boolean).join(' · ')}
                </div>
              )}
              <div className="rv-divider" />

              {f.objective && (
                <div className="rv-section">
                  <div className="rv-sec-title">Career Objective</div>
                  <div className="rv-text">{f.objective}</div>
                </div>
              )}

              {(f.edu || f.institution) && (
                <div className="rv-section">
                  <div className="rv-sec-title">Education</div>
                  <div>
                    <span className="rv-exp-title">{f.edu}</span>
                    {f.institution && <span className="rv-text"> — {f.institution}</span>}
                    {f.eduYear     && <span className="rv-exp-period"> ({f.eduYear})</span>}
                    {f.percentage  && <span className="rv-exp-period"> · {f.percentage}</span>}
                  </div>
                </div>
              )}

              {f.skills && (
                <div className="rv-section">
                  <div className="rv-sec-title">Skills</div>
                  <div className="rv-skill-wrap">
                    {f.skills.split(',').map(s => s.trim()).filter(Boolean).map(s => (
                      <span key={s} className="rv-skill">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {f.exp1Title && (
                <div className="rv-section">
                  <div className="rv-sec-title">Work Experience</div>
                  <div className="rv-exp-title">{f.exp1Title}</div>
                  <div className="rv-exp-company">{f.exp1Company}</div>
                  {f.exp1Period && <div className="rv-exp-period">{f.exp1Period}</div>}
                  {f.exp1Desc   && <div className="rv-exp-desc">{f.exp1Desc}</div>}
                  {f.exp2Title && (
                    <div style={{ marginTop: 10 }}>
                      <div className="rv-exp-title">{f.exp2Title}</div>
                      <div className="rv-exp-company">{f.exp2Company}</div>
                      {f.exp2Period && <div className="rv-exp-period">{f.exp2Period}</div>}
                      {f.exp2Desc   && <div className="rv-exp-desc">{f.exp2Desc}</div>}
                    </div>
                  )}
                </div>
              )}

              {f.certifications && (
                <div className="rv-section">
                  <div className="rv-sec-title">Certifications & Courses</div>
                  <div className="rv-text">{f.certifications}</div>
                </div>
              )}

              {f.languages && (
                <div className="rv-section">
                  <div className="rv-sec-title">Languages Known</div>
                  <div className="rv-text">{f.languages}</div>
                </div>
              )}

              {f.hobbies && (
                <div className="rv-section">
                  <div className="rv-sec-title">Interests & Hobbies</div>
                  <div className="rv-text">{f.hobbies}</div>
                </div>
              )}

              {f.references && (
                <div className="rv-section">
                  <div className="rv-sec-title">References</div>
                  <div className="rv-text">{f.references}</div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '70px 20px', color: 'var(--br)' }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>📄</div>
              <div style={{ fontSize: 15, color: 'var(--gy)' }}>Fill in the form to see your resume preview here.</div>
              <div style={{ fontSize: 13, color: 'var(--br)', marginTop: 8 }}>Your resume updates automatically as you type!</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
