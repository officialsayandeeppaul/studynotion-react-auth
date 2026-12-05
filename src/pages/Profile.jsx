import { Link } from 'react-router-dom'
import Button from '../components/Button'
import '../styles/Pages.css'

// dummy user data (no backend yet)
const user = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  accountType: "Student",
  joined: "December 2026",
  phone: "Not added",
}

function Profile({ isLoggedIn }) {

  if (!isLoggedIn) {
    return (
      <div className='page'>
        <div className='empty-state'>
          <h2>You are not logged in</h2>
          <p>Please log in to see your profile.</p>
          <div className='page-actions'>
            <Link to='/login'><Button>Log In</Button></Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='page'>
      <h1>My <span className='highlight'>Profile</span></h1>

      <div className='profile-card'>
        <div className='avatar'>
          {user.firstName[0]}{user.lastName[0]}
        </div>
        <div>
          <h2>{user.firstName} {user.lastName}</h2>
          <p>{user.email}</p>
          <span className='badge'>{user.accountType}</span>
        </div>
      </div>

      <h2>Personal Details</h2>
      <div className='detail-list'>
        <div className='card'>
          <p>First Name</p>
          <p>{user.firstName}</p>
        </div>
        <div className='card'>
          <p>Last Name</p>
          <p>{user.lastName}</p>
        </div>
        <div className='card'>
          <p>Email</p>
          <p>{user.email}</p>
        </div>
        <div className='card'>
          <p>Phone</p>
          <p>{user.phone}</p>
        </div>
        <div className='card'>
          <p>Account Type</p>
          <p>{user.accountType}</p>
        </div>
        <div className='card'>
          <p>Member Since</p>
          <p>{user.joined}</p>
        </div>
      </div>
    </div>
  )
}

export default Profile
