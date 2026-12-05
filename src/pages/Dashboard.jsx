import { Link } from 'react-router-dom'
import Button from '../components/Button'
import '../styles/Pages.css'

const stats = [
  { value: 3, label: "Enrolled Courses" },
  { value: 1, label: "Completed" },
  { value: "12h", label: "Learning Time" },
]

const courses = [
  { name: "HTML & CSS Basics", progress: 100 },
  { name: "JavaScript Fundamentals", progress: 65 },
  { name: "React for Beginners", progress: 20 },
]

function Dashboard({ isLoggedIn }) {

  // simple protection - show a message if user is not logged in
  if (!isLoggedIn) {
    return (
      <div className='page'>
        <div className='empty-state'>
          <h2>You are not logged in</h2>
          <p>Please log in to see your dashboard.</p>
          <div className='page-actions'>
            <Link to='/login'><Button>Log In</Button></Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='page'>
      <h1>My <span className='highlight'>Dashboard</span></h1>
      <p className='page-subtitle'>Welcome back! Here's how your learning is going.</p>

      <div className='card-grid'>
        {stats.map((item) => (
          <div className='card stat-card' key={item.label}>
            <p className='stat-value'>{item.value}</p>
            <p className='stat-label'>{item.label}</p>
          </div>
        ))}
      </div>

      <h2>Continue Learning</h2>
      <div className='card course-list'>
        {courses.map((course) => (
          <div className='course-row' key={course.name}>
            <div className='course-row-head'>
              <span>{course.name}</span>
              <span>{course.progress}%</span>
            </div>
            <div className='progress'>
              <span style={{ width: `${course.progress}%` }}></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
