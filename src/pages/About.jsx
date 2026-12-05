import { FaBullseye, FaEye } from 'react-icons/fa'
import '../styles/Pages.css'

const stats = [
  { value: "5K+", label: "Active Students" },
  { value: "10+", label: "Mentors" },
  { value: "200+", label: "Courses" },
  { value: "50+", label: "Awards" },
]

function About() {
  return (
    <div className='page'>
      <h1>About <span className='highlight'>StudyNotion</span></h1>
      <p className='page-subtitle'>
        We are on a mission to make quality coding education simple,
        affordable and available to everyone.
      </p>

      <div className='card-grid'>
        <div className='card'>
          <div className='card-icon'><FaBullseye /></div>
          <h3>Our Mission</h3>
          <p>Help learners build real skills through practical, project-based courses.</p>
        </div>
        <div className='card'>
          <div className='card-icon'><FaEye /></div>
          <h3>Our Vision</h3>
          <p>A world where anyone can learn to code, no matter where they start.</p>
        </div>
      </div>

      <h2>Our Numbers</h2>
      <div className='card-grid stat-grid'>
        {stats.map((item) => (
          <div className='card stat-card' key={item.label}>
            <p className='stat-value'>{item.value}</p>
            <p className='stat-label'>{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default About
