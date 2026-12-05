import { Link } from 'react-router-dom'
import { FaLaptopCode, FaChalkboardTeacher, FaCertificate } from 'react-icons/fa'
import Button from '../components/Button'
import '../styles/Pages.css'

const features = [
  {
    icon: <FaLaptopCode />,
    title: "Learn by Coding",
    desc: "Hands-on lessons and projects so you actually build things.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Expert Instructors",
    desc: "Learn from people who work in the industry every day.",
  },
  {
    icon: <FaCertificate />,
    title: "Get Certified",
    desc: "Earn a certificate for every course you complete.",
  },
]

function Home() {
  return (
    <div className='page'>
      <section className='hero-section'>
        <h1>
          Empower Your Future with <span className='highlight'>Coding Skills</span>
        </h1>
        <p className='page-subtitle'>
          Learn at your own pace, from anywhere in the world, with hands-on
          projects, quizzes and personalised feedback from instructors.
        </p>
        <div className='page-actions'>
          <Link to='/signup'><Button>Get Started</Button></Link>
          <Link to='/about'><Button>Learn More</Button></Link>
        </div>
      </section>

      <h2>Why StudyNotion?</h2>
      <div className='card-grid'>
        {features.map((item) => (
          <div className='card' key={item.title}>
            <div className='card-icon'>{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
