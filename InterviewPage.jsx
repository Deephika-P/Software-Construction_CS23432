// ─────────────────────────────────────────────
//  InterviewPage — AI Mock Interview Practice
// ─────────────────────────────────────────────
import { useState } from 'react'
import { INTERVIEW_CATEGORIES } from '../data/data.js'
import { useClaude } from '../hooks/useClaude.js'
import { Spinner, ProgressBar, Callout } from './UI.jsx'

const TIPS = [
  'Speak clearly and confidently — take a breath before answering.',
  'Use the STAR method: Situation → Task → Action → Result.',
  'Give specific examples from your life, not generic answers.',
  'It is OK to say "Let me think for a moment" before answering.',
  'Interviewers value honesty and enthusiasm over perfect answers.',
  'Practice out loud, not just in your head — it makes a big difference!',
]

export default function InterviewPage() {
  const [cat,       setCat]      = useState(null)
  const [phase,     setPhase]    = useState('select')   // select | question | answered | done
  const [question,  setQuestion] = useState('')
  const [answer,    setAnswer]   = useState('')
  const [feedback,  setFeedback] = useState('')
  const [score,     setScore]    = useState(null)
  const [qNum,      setQNum]     = useState(1)
  const [history,   setHistory]  = useState([])
  const [tipIdx]                 = useState(() => Math.floor(Math.random() * TIPS.length))
  const { ask, loading }         = useClaude()

  const MAX_QUESTIONS = 5

  // Fetch a new question
  const fetchQuestion = async (category, prevHistory = []) => {
    setPhase('loading')
    const prevStr = prevHistory.map((h, i) => `Q${i + 1}: ${h.q}`).join('\n')
    try {
      const q = await ask({
        messages: [{
          role: 'user',
          content: `Generate interview question #${prevHistory.length + 1} for someone applying for a ${category.prompt}.
${prevStr ? `Previous questions asked:\n${prevStr}\n\nGenerate a DIFFERENT question from the above.` : ''}
Rules: 
- One clear, practical question only
- Suitable for women from various backgrounds in India
- Mix of: personal intro, motivation, skill-based, situational, strength/weakness questions
- Output ONLY the question text — no numbering, no preamble`,
        }],
        system: 'You generate concise, fair interview questions for women job-seekers in India. Output only the question text, no extra text.',
        maxTokens: 120,
      })
      setQuestion(q.replace(/^["\d.\s]+/, '').replace(/["']$/, '').trim())
      setPhase('question')
    } catch {
      setQuestion('Please introduce yourself and tell us why you are interested in this position.')
      setPhase('question')
    }
  }

  // Start interview
  const startInterview = async (c) => {
    setCat(c)
    setHistory([])
    setQNum(1)
    setAnswer('')
    setFeedback('')
    setScore(null)
    await fetchQuestion(c, [])
  }

  // Submit answer + get feedback
  const submitAnswer = async () => {
    if (!answer.trim()) return
    setPhase('loading')
    try {
      const raw = await ask({
        messages: [{
          role: 'user',
          content: `You are evaluating an interview answer for a ${cat.prompt} job in India.

Interview Question: "${question}"
Candidate's Answer: "${answer}"

Give structured feedback in this EXACT format:
SCORE: [number 1-10]
STRENGTHS: [what was good — 1-2 sentences]
IMPROVE: [one specific, actionable improvement — 1-2 sentences]
BETTER_ANSWER: [a model answer example in 2-3 sentences]
ENCOURAGE: [one warm, motivating sentence in simple English]

Be encouraging, practical, and specific. Assume the candidate is a woman from India, possibly returning to work after a gap.`,
        }],
        system: 'You are a warm, expert interview coach for women job-seekers in India. Parse and structure your feedback clearly using the specified format.',
        maxTokens: 400,
      })

      // Parse structured feedback
      const get = (key) => {
        const m = raw.match(new RegExp(`${key}:\\s*(.+?)(?=\\n[A-Z_]+:|$)`, 's'))
        return m ? m[1].trim() : ''
      }
      const parsedScore   = parseInt(get('SCORE'))   || 7
      const strengths     = get('STRENGTHS')    || ''
      const improve       = get('IMPROVE')      || ''
      const betterAnswer  = get('BETTER_ANSWER')|| ''
      const encourage     = get('ENCOURAGE')    || 'Keep practicing — you are improving with every attempt!'

      const fbText = [
        strengths    && `✅ Strengths: ${strengths}`,
        improve      && `💡 Improve: ${improve}`,
        betterAnswer && `📌 Model Answer: ${betterAnswer}`,
        `🌟 ${encourage}`,
      ].filter(Boolean).join('\n\n')

      setScore(parsedScore)
      setFeedback(fbText)
      setHistory(p => [...p, { q: question, a: answer, fb: fbText, score: parsedScore }])
      setPhase('answered')
    } catch {
      setFeedback('Great effort! Your answer shows sincerity and effort. Keep practicing and each answer will get better. You are on the right track! 🌸')
      setScore(7)
      setHistory(p => [...p, { q: question, a: answer, fb: 'Practice feedback saved.', score: 7 }])
      setPhase('answered')
    }
  }

  // Next question
  const nextQuestion = async () => {
    const nextNum = qNum + 1
    if (nextNum > MAX_QUESTIONS) { setPhase('done'); return }
    setQNum(nextNum)
    setAnswer('')
    setFeedback('')
    setScore(null)
    await fetchQuestion(cat, history)
  }

  const avgScore = history.length
    ? Math.round(history.reduce((s, h) => s + h.score, 0) / history.length)
    : 0

  // ── SELECT SCREEN ──
  if (phase === 'select' || !cat) {
    return (
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '28px 22px' }}>
        <style>{`
          .cat-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 13px; margin-bottom: 24px; }
          .cat-card {
            background: var(--wh); border: 1.5px solid var(--br);
            border-radius: var(--r-lg); padding: 20px 14px;
            cursor: pointer; text-align: center;
            transition: all var(--t-med);
          }
          .cat-card:hover { border-color: var(--tl); background: var(--tl-l); transform: translateY(-2px); box-shadow: var(--shadow-md); }
          .cat-icon { font-size: 30px; margin-bottom: 9px; }
          .cat-name { font-size: 13px; font-weight: 700; color: var(--dk); }
          @media(max-width:600px) { .cat-grid { grid-template-columns: repeat(2,1fr); } }
        `}</style>

        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--dk)', marginBottom: 8 }}>
            🎤 Mock Interview Practice
          </h1>
          <p style={{ color: 'var(--gy)', fontSize: 15, lineHeight: 1.6 }}>
            Practice {MAX_QUESTIONS} real interview questions with AI feedback. Build confidence before the big day!
          </p>
        </div>

        <div className="cat-grid">
          {INTERVIEW_CATEGORIES.map(c => (
            <div key={c.id} className="cat-card" onClick={() => startInterview(c)}>
              <div className="cat-icon">{c.icon}</div>
              <div className="cat-name">{c.name}</div>
            </div>
          ))}
        </div>

        <Callout color="saffron" icon="✦">
          <strong>How It Works:</strong> Pick a job category → AI asks you an interview question → Type your answer → Get instant feedback with a score, strengths, and a model answer → Move to the next question. Repeat for 5 questions!
        </Callout>

        <div style={{ marginTop: 18, padding: 16, background: 'var(--tl-l)', borderRadius: 'var(--r-md)', fontSize: 13, color: 'var(--tl-d)' }}>
          💬 <strong>Interview Tip of the Day:</strong> {TIPS[tipIdx]}
        </div>
      </div>
    )
  }

  // ── DONE / RESULTS SCREEN ──
  if (phase === 'done') {
    return (
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '28px 22px' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: 56, marginBottom: 10 }}>🎉</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--dk)', marginBottom: 8 }}>
            Interview Practice Complete!
          </h2>
          <p style={{ color: 'var(--gy)', fontSize: 15 }}>You answered all {MAX_QUESTIONS} questions for {cat.icon} {cat.name}.</p>
        </div>

        {/* Score card */}
        <div style={{ background: 'var(--wh)', border: '1px solid var(--br)', borderRadius: 'var(--r-xl)', padding: 28, marginBottom: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gy)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 10 }}>Overall Performance Score</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 60, fontWeight: 700, color: avgScore >= 7 ? 'var(--tl)' : avgScore >= 5 ? 'var(--sf)' : 'var(--rs)', lineHeight: 1, marginBottom: 8 }}>
            {avgScore}<span style={{ fontSize: 24, color: 'var(--gy)' }}>/10</span>
          </div>
          <div style={{ fontSize: 14, color: 'var(--gy)', marginBottom: 18 }}>
            {avgScore >= 8 ? '🌟 Excellent! You are well-prepared for real interviews.' :
             avgScore >= 6 ? '✅ Good performance! A little more practice and you will shine.' :
                             '💪 Keep practicing! Every attempt makes you more confident.'}
          </div>
          <ProgressBar value={avgScore} max={10} color={avgScore >= 7 ? 'var(--tl)' : avgScore >= 5 ? 'var(--sf)' : 'var(--rs)'} />
        </div>

        {/* Question history */}
        <div style={{ background: 'var(--wh)', border: '1px solid var(--br)', borderRadius: 'var(--r-xl)', padding: 24, marginBottom: 20 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--dk)', marginBottom: 16 }}>Your Answers & Scores</div>
          {history.map((h, i) => (
            <div key={i} style={{ padding: '14px 0', borderBottom: i < history.length - 1 ? '1px solid var(--br)' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--dk)', flex: 1 }}>Q{i+1}: {h.q}</div>
                <div style={{ flexShrink: 0, marginLeft: 12, fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: h.score >= 7 ? 'var(--tl)' : h.score >= 5 ? 'var(--sf)' : 'var(--rs)' }}>
                  {h.score}/10
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--gy)', fontStyle: 'italic' }}>
                "{h.a.substring(0, 100)}{h.a.length > 100 ? '...' : ''}"
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button
            onClick={() => { setCat(null); setPhase('select'); setHistory([]); }}
            style={{ flex: 1, padding: '13px', background: 'var(--tl)', color: '#fff', border: 'none', borderRadius: 'var(--r-md)', fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}
          >
            🔄 Practice Another Category
          </button>
          <button
            onClick={() => { setQNum(1); setAnswer(''); setFeedback(''); setScore(null); setHistory([]); fetchQuestion(cat, []); }}
            style={{ flex: 1, padding: '13px', background: 'var(--wh)', color: 'var(--tl)', border: '1.5px solid var(--tl)', borderRadius: 'var(--r-md)', fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}
          >
            ↩ Retry {cat.name}
          </button>
        </div>
      </div>
    )
  }

  // ── INTERVIEW SCREEN ──
  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '28px 22px' }}>
      <style>{`
        .q-box {
          background: var(--wh); border: 1px solid var(--br);
          border-radius: var(--r-lg); padding: 24px; margin-bottom: 16px;
          box-shadow: var(--shadow-sm);
        }
        .q-label { font-size: 11px; font-weight: 800; color: var(--tl); text-transform: uppercase; letter-spacing: .08em; margin-bottom: 9px; }
        .q-text { font-family: var(--font-display); font-size: 19px; color: var(--dk); line-height: 1.45; }
        .ans-input {
          width: 100%; padding: 14px; border: 1.5px solid var(--br);
          border-radius: var(--r-md); font-family: var(--font-body);
          font-size: 14px; resize: vertical; min-height: 120px;
          outline: none; margin-bottom: 12px; line-height: 1.65;
          transition: border-color .2s; color: var(--dk);
        }
        .ans-input:focus { border-color: var(--tl); }
        .fb-box {
          background: var(--tl-l); border: 1px solid rgba(11,117,117,.2);
          border-radius: var(--r-lg); padding: 20px; margin-bottom: 16px;
          animation: fadeUp .3s ease;
        }
        .fb-label { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; color: var(--tl-d); margin-bottom: 10px; }
        .fb-score {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 5px 14px; border-radius: var(--r-full);
          font-weight: 800; font-size: 15px; margin-bottom: 12px;
        }
        .act-row { display: flex; gap: 10px; flex-wrap: wrap; }
        .act-btn {
          padding: 12px 22px; border: none; border-radius: var(--r-md);
          font-family: var(--font-body); font-size: 14px; font-weight: 600;
          cursor: pointer; transition: all var(--t-fast);
          display: flex; align-items: center; gap: 7px;
        }
        .prog-header {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 18px;
        }
      `}</style>

      {/* Header */}
      <div className="prog-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 22 }}>{cat.icon}</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--dk)' }}>
              {cat.name} Interview
            </h2>
          </div>
          <div style={{ fontSize: 13, color: 'var(--gy)' }}>
            Question {qNum} of {MAX_QUESTIONS} &nbsp;·&nbsp; {history.length} answered
          </div>
        </div>
        <button
          onClick={() => { setCat(null); setPhase('select'); }}
          style={{ padding: '8px 13px', border: '1px solid var(--br)', borderRadius: 'var(--r-sm)', background: 'var(--wh)', cursor: 'pointer', fontSize: 13, color: 'var(--gy)', fontFamily: 'var(--font-body)' }}
        >
          ← Change
        </button>
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: 20 }}>
        <ProgressBar value={qNum - 1} max={MAX_QUESTIONS} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--gy)', marginTop: 4 }}>
          <span>Start</span>
          <span>{Math.round(((qNum - 1) / MAX_QUESTIONS) * 100)}% complete</span>
          <span>Finish</span>
        </div>
      </div>

      {/* Previous answers mini-log */}
      {history.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          {history.slice(-2).map((h, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px', background: 'var(--cr)', borderRadius: 'var(--r-sm)', marginBottom: 5, borderLeft: '3px solid var(--tl)', fontSize: 12 }}>
              <span style={{ fontWeight: 700, color: 'var(--tl)' }}>Q{history.length - history.slice(-2).length + i + 1}</span>
              <span style={{ color: 'var(--gy)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.q}</span>
              <span style={{ fontWeight: 700, color: h.score >= 7 ? 'var(--tl)' : 'var(--sf)', flexShrink: 0 }}>{h.score}/10</span>
            </div>
          ))}
        </div>
      )}

      {/* Loading */}
      {phase === 'loading' && (
        <div className="q-box" style={{ textAlign: 'center', padding: 48 }}>
          <Spinner size={36} dark style={{ marginBottom: 16 }} />
          <div style={{ color: 'var(--gy)', fontSize: 14 }}>
            {history.length === 0 ? 'Preparing your first question...' : 'Generating your next question...'}
          </div>
        </div>
      )}

      {/* Question + Answer */}
      {(phase === 'question' || phase === 'answered') && (
        <>
          <div className="q-box">
            <div className="q-label">🎤 Interview Question {qNum}</div>
            <div className="q-text">{question}</div>
          </div>

          {phase === 'question' && (
            <>
              <textarea
                className="ans-input"
                placeholder="Type your answer here — take your time, there is no rush! Try to answer in 3–5 sentences."
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                disabled={loading}
              />
              <div style={{ fontSize: 12, color: 'var(--gy)', marginBottom: 14 }}>
                💡 Tip: {TIPS[(tipIdx + qNum) % TIPS.length]}
              </div>
              <div className="act-row">
                <button
                  className="act-btn"
                  onClick={submitAnswer}
                  disabled={!answer.trim() || loading}
                  style={{ background: loading ? 'var(--br)' : 'var(--tl)', color: '#fff', flex: 1, justifyContent: 'center' }}
                >
                  {loading ? <><Spinner size={16} /> Evaluating...</> : 'Submit My Answer →'}
                </button>
              </div>
            </>
          )}

          {phase === 'answered' && (
            <>
              {/* User answer recap */}
              <div style={{ padding: '12px 16px', background: 'var(--cr)', borderRadius: 'var(--r-md)', marginBottom: 14, fontSize: 13, color: 'var(--gy)', borderLeft: '3px solid var(--br)' }}>
                <strong style={{ color: 'var(--dk)' }}>Your answer:</strong> {answer}
              </div>

              {/* Score */}
              {score !== null && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <span style={{ fontSize: 13, color: 'var(--gy)', fontWeight: 600 }}>Your Score:</span>
                  <div className="fb-score" style={{
                    background: score >= 7 ? 'var(--tl-l)' : score >= 5 ? 'var(--sf-l)' : 'var(--rs-l)',
                    color: score >= 7 ? 'var(--tl-d)' : score >= 5 ? 'var(--sf-d)' : 'var(--rs-d)',
                  }}>
                    {score}/10 {score >= 8 ? '🌟' : score >= 6 ? '✅' : '💪'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <ProgressBar value={score} max={10} color={score >= 7 ? 'var(--tl)' : score >= 5 ? 'var(--sf)' : 'var(--rs)'} />
                  </div>
                </div>
              )}

              {/* Feedback */}
              <div className="fb-box">
                <div className="fb-label">✦ AI Coach Feedback</div>
                <div style={{ fontSize: 14, color: 'var(--dk)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                  {feedback}
                </div>
              </div>

              <div className="act-row">
                <button
                  className="act-btn"
                  onClick={() => { setAnswer(''); setFeedback(''); setScore(null); setPhase('question'); }}
                  style={{ background: 'var(--wh)', color: 'var(--gy)', border: '1.5px solid var(--br)', flex: 1, justifyContent: 'center' }}
                >
                  ↩ Try Again
                </button>
                {qNum < MAX_QUESTIONS ? (
                  <button
                    className="act-btn"
                    onClick={nextQuestion}
                    disabled={loading}
                    style={{ background: 'var(--sf)', color: '#fff', flex: 1, justifyContent: 'center' }}
                  >
                    {loading ? <><Spinner size={15} /> Loading...</> : `Next Question (${qNum + 1}/${MAX_QUESTIONS}) →`}
                  </button>
                ) : (
                  <button
                    className="act-btn"
                    onClick={() => setPhase('done')}
                    style={{ background: 'var(--tl)', color: '#fff', flex: 1, justifyContent: 'center' }}
                  >
                    🎉 See My Results
                  </button>
                )}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}
