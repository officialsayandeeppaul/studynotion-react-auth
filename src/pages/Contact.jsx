import { useState } from 'react'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa'
import toast from 'react-hot-toast'
import Button from '../components/Button'
import '../styles/LoginForm.css'
import '../styles/Pages.css'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(data) {
  const errors = {}
  if (!data.name.trim()) errors.name = "Name is required"
  if (!data.email.trim()) {
    errors.email = "Email is required"
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Enter a valid email address"
  }
  if (data.message.trim().length < 10) errors.message = "Message must be at least 10 characters"
  return errors
}

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [touched, setTouched] = useState({})

  const errors = validate(formData)

  function changeHandler(event) {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  function blurHandler(event) {
    setTouched((prev) => ({ ...prev, [event.target.name]: true }))
  }

  function showError(field) {
    return touched[field] && errors[field]
  }

  function submitHandler(event) {
    event.preventDefault()
    setTouched({ name: true, email: true, message: true })

    if (Object.keys(errors).length > 0) {
      toast.error(Object.values(errors)[0])
      return
    }

    toast.success("Message sent! We'll get back to you soon.")
    setFormData({ name: "", email: "", message: "" })
    setTouched({})
  }

  return (
    <div className='page'>
      <h1>Get in <span className='highlight'>Touch</span></h1>
      <p className='page-subtitle'>Have a question? Send us a message and we'll reply within a day.</p>

      <div className='contact-layout'>
        <div className='contact-info'>
          <div className='card'>
            <div className='card-icon'><FaEnvelope /></div>
            <div>
              <h3>Email</h3>
              <p>support@studynotion.com</p>
            </div>
          </div>
          <div className='card'>
            <div className='card-icon'><FaPhoneAlt /></div>
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div className='card'>
            <div className='card-icon'><FaMapMarkerAlt /></div>
            <div>
              <h3>Address</h3>
              <p>Kolkata, India</p>
            </div>
          </div>
        </div>

        <form className='contact-form' onSubmit={submitHandler} noValidate>
          <label className='form-label' htmlFor='contactName'>
            <p>Name <sup>*</sup></p>
            <input
              id='contactName'
              type='text'
              name='name'
              placeholder='Enter your name'
              value={formData.name}
              onChange={changeHandler}
              onBlur={blurHandler}
              className={showError("name") ? "input-error" : ""}
            />
            {showError("name") && <span className='error-text'>{errors.name}</span>}
          </label>

          <label className='form-label' htmlFor='contactEmail'>
            <p>Email Address <sup>*</sup></p>
            <input
              id='contactEmail'
              type='email'
              name='email'
              placeholder='Enter your email address'
              value={formData.email}
              onChange={changeHandler}
              onBlur={blurHandler}
              className={showError("email") ? "input-error" : ""}
            />
            {showError("email") && <span className='error-text'>{errors.email}</span>}
          </label>

          <label className='form-label' htmlFor='contactMessage'>
            <p>Message <sup>*</sup></p>
            <textarea
              id='contactMessage'
              name='message'
              placeholder='Write your message'
              value={formData.message}
              onChange={changeHandler}
              onBlur={blurHandler}
              className={showError("message") ? "input-error" : ""}
            />
            {showError("message") && <span className='error-text'>{errors.message}</span>}
          </label>

          <Button type='submit'>Send Message</Button>
        </form>
      </div>
    </div>
  )
}

export default Contact
