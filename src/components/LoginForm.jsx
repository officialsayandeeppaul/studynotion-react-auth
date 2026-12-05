import React, { useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link } from 'react-router-dom';
import '../styles/LoginForm.css';
import { useNavigate } from 'react-router-dom';
import "../styles/Button.css"
import Button from './Button';
import toast from 'react-hot-toast';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// returns an object of error messages - empty object means valid
function validate(data) {
  const errors = {}

  if (!data.email.trim()) {
    errors.email = "Email is required"
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Enter a valid email address"
  }

  if (!data.password) {
    errors.password = "Password is required"
  } else if (data.password.length < 8) {
    errors.password = "Password must be at least 8 characters"
  }

  return errors
}

function LoginForm({ setIsloggedIn }) {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const [showPassword, setShowPassword] = useState(false)

  // errors are shown only for fields the user has visited
  const [touched, setTouched] = useState({})

  const errors = validate(formData)

  function changeHandler(event) {
    setFormData((prevData) => (
      {
        ...prevData,
        [event.target.name]: event.target.value
      }
    ))
  }

  function blurHandler(event) {
    setTouched((prev) => ({ ...prev, [event.target.name]: true }))
  }

  function showError(field) {
    return touched[field] && errors[field]
  }

  function submitHandler(event) {
    console.log("Inside submit Handler of Login Form")
    event.preventDefault()

    setTouched({ email: true, password: true })

    if (Object.keys(errors).length > 0) {
      toast.error(Object.values(errors)[0])
      return
    }

    setIsloggedIn(true)
    toast.success("Logged In Succesfully")
    navigate("/dashboard")
  }

  return (
    <div className='login-form'>
      <form action="" onSubmit={submitHandler} noValidate>
        <label className='form-label' htmlFor="loginEmail">
          <p>Email Address <sup>*</sup></p>
          <input
            id='loginEmail'
            type="email"
            required
            placeholder='Enter your email address'
            onChange={changeHandler}
            onBlur={blurHandler}
            name='email'
            value={formData.email}
            className={showError("email") ? "input-error" : ""}
          />
          {showError("email") && <span className='error-text'>{errors.email}</span>}
        </label>

        <label className='form-label' htmlFor="loginPassword">
          <p>Password <sup>*</sup></p>
          <div className='password-field'>
            <input
              id='loginPassword'
              type={showPassword ? ("text") : ("password")}
              required
              placeholder='Enter your password'
              onChange={changeHandler}
              onBlur={blurHandler}
              name='password'
              value={formData.password}
              className={showError("password") ? "input-error" : ""}
            />

            <span
              className='toggle-password'
              onClick={() => setShowPassword((prev) => !prev)}
            >{showPassword ? (<AiOutlineEyeInvisible />) : (<AiOutlineEye />
            )}</span>
          </div>
          {showError("password") && <span className='error-text'>{errors.password}</span>}
        </label>
        <Link className='forgot-password-link'>
          <p>Forgot Password</p>
        </Link>
        <Button type='submit'>
          Sign In
        </Button>
      </form>
    </div>
  )
}

export default LoginForm
