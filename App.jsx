// ═══════════════════════════════════════════════════════════
//  ShaktiJobs — Root Application
//  Smart Job Navigator for Women 🌸
// ═══════════════════════════════════════════════════════════
import { useState } from 'react'
import Navbar        from './components/Navbar.jsx'
import HomePage      from './components/HomePage.jsx'
import { JobsPage, GuidePage } from './components/JobsPage.jsx'
import ChatPage      from './components/ChatPage.jsx'
import ResumePage    from './components/ResumePage.jsx'
import InterviewPage from './components/InterviewPage.jsx'
import { JOBS }      from './data/data.js'

export default function App() {
  const [page,           setPage]   = useState('home')
  const [selectedSkills, setSS]     = useState([])
  const [education,      setEdu]    = useState('')
  const [city,           setCity]   = useState('')
  const [guideJob,       setGuide]  = useState(null)

  const toggleSkill = (s) =>
    setSS(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])

  // Filter jobs by selected skills
  const matchedJobs = JOBS.filter(j =>
    selectedSkills.length === 0 ||
    j.skills.some(s => selectedSkills.includes(s))
  )

  const navigate = (p) => {
    setGuide(null)
    setPage(p)
  }

  return (
    <>
      <Navbar page={page} setPage={navigate} />

      {page === 'home' && (
        <HomePage
          selectedSkills={selectedSkills}
          toggleSkill={toggleSkill}
          education={education}
          setEducation={setEdu}
          city={city}
          setCity={setCity}
          onSearch={() => setPage('jobs')}
        />
      )}

      {page === 'jobs' && !guideJob && (
        <JobsPage
          jobs={matchedJobs}
          selectedSkills={selectedSkills}
          onGuide={(job) => { setGuide(job); setPage('jobs') }}
        />
      )}

      {page === 'jobs' && guideJob && (
        <GuidePage
          job={guideJob}
          onBack={() => setGuide(null)}
        />
      )}

      {page === 'chat'      && <ChatPage />}
      {page === 'resume'    && <ResumePage selectedSkills={selectedSkills} />}
      {page === 'interview' && <InterviewPage />}
    </>
  )
}
