import React from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useState } from 'react';
import '../styles/SignUpForm.css';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const NAME_REGEX = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// returns an object like { firstName: "error msg", ... } - empty object means valid
function validate(data) {
  const errors = {}

  // First name
  if (!data.firstName.trim()) {
    errors.firstName = "First name is required"
  } else if (data.firstName.trim().length < 2) {
    errors.firstName = "First name must be at least 2 characters"
  } else if (!NAME_REGEX.test(data.firstName.trim())) {
    errors.firstName = "Only letters are allowed"
  }

  // Last name
  if (!data.lastName.trim()) {
    errors.lastName = "Last name is required"
  } else if (!NAME_REGEX.test(data.lastName.trim())) {
    errors.lastName = "Only letters are allowed"
  }

  // Email
  if (!data.email.trim()) {
    errors.email = "Email is required"
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Enter a valid email address"
  }

  // Password
  if (!data.password) {
    errors.password = "Password is required"
  } else if (data.password.length < 8) {
    errors.password = "Password must be at least 8 characters"
  } else if (!/[A-Z]/.test(data.password)) {
    errors.password = "Add at least one uppercase letter"
  } else if (!/[a-z]/.test(data.password)) {
    errors.password = "Add at least one lowercase letter"
  } else if (!/[0-9]/.test(data.password)) {
    errors.password = "Add at least one number"
  } else if (!/[^A-Za-z0-9]/.test(data.password)) {
    errors.password = "Add at least one special character (e.g. @, #, !)"
  } else if (/\s/.test(data.password)) {
    errors.password = "Password cannot contain spaces"
  }

  // Confirm password - must be same as password
  if (!data.confirmPassword) {
    errors.confirmPassword = "Please confirm your password"
  } else if (data.confirmPassword !== data.password) {
    errors.confirmPassword = "Passwords do not match"
  }

  return errors
}

function SignUpForm({setIsloggedIn}) {

  const navigate = useNavigate()

  const [accountType, setAccountType] = useState("Student")

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // which fields the user has already visited - errors are shown only for these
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
    event.preventDefault()
    console.log("Inside submit Handler of SignUp Form")

    // mark every field as touched so all errors become visible
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      password: true,
      confirmPassword: true
    })

    if (Object.keys(errors).length > 0) {
      // show the first error as a toast
      toast.error(Object.values(errors)[0])
      return
    }

    const accountData = { ...formData, accountType }
    console.log("Account data:", accountData)

    setIsloggedIn(true)
    toast.success("Account Created Successfully")
    navigate("/dashboard")
  }

  // password strength checklist
  const passwordRules = [
    { label: "8+ characters", ok: formData.password.length >= 8 },
    { label: "Uppercase", ok: /[A-Z]/.test(formData.password) },
    { label: "Lowercase", ok: /[a-z]/.test(formData.password) },
    { label: "Number", ok: /[0-9]/.test(formData.password) },
    { label: "Special char", ok: /[^A-Za-z0-9]/.test(formData.password) },
  ]

  return (
    <div className='signup-form'>
      <form action="" onSubmit={submitHandler} noValidate>
        {/* Student-Instructor Toggle Bar  */}
        <div className='account-type-tabs'>
          <button
            type='button'
            className={accountType === "Student" ? "active" : ""}
            onClick={() => setAccountType("Student")}
          >
            Student
          </button>
          <button
            type='button'
            className={accountType === "Instructor" ? "active" : ""}
            onClick={() => setAccountType("Instructor")}
          >
            Instructor
          </button>
        </div>

        <div className='name-fields-row'>
          <label className='form-label' htmlFor="firstName">
            <p>First Name <sup>*</sup></p>
            <input
              id='firstName'
              type="text"
              required
              placeholder='Enter your first name'
              onChange={changeHandler}
              onBlur={blurHandler}
              name='firstName'
              value={formData.firstName}
              className={showError("firstName") ? "input-error" : ""}
            />
            {showError("firstName") && <span className='error-text'>{errors.firstName}</span>}
          </label>

          <label className='form-label' htmlFor="lastName">
            <p>Last Name <sup>*</sup></p>
            <input
              id='lastName'
              type="text"
              required
              placeholder='Enter your last name'
              onChange={changeHandler}
              onBlur={blurHandler}
              name='lastName'
              value={formData.lastName}
              className={showError("lastName") ? "input-error" : ""}
            />
            {showError("lastName") && <span className='error-text'>{errors.lastName}</span>}
          </label>
        </div>

        <label className='form-label' htmlFor="signupEmail">
          <p>Email Address <sup>*</sup></p>
          <input
            id='signupEmail'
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


        <label className='form-label' htmlFor="signupPassword">
          <p>Create Password <sup>*</sup></p>
          <div className='password-field'>
            <input
              id='signupPassword'
              type={showPassword ? ("text") : ("password")}
              required
              placeholder='Enter password'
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

          {
            formData.password &&
            <ul className='password-rules'>
              {passwordRules.map((rule) => (
                <li key={rule.label} className={rule.ok ? "ok" : ""}>
                  {rule.ok ? "✓" : "•"} {rule.label}
                </li>
              ))}
            </ul>
          }
        </label>

        <label className='form-label' htmlFor="confirmPassword">
          <p>Confirm Password <sup>*</sup></p>
          <div className='password-field'>
            <input
              id='confirmPassword'
              type={showConfirmPassword ? ("text") : ("password")}
              required
              placeholder='Confirm password'
              onChange={changeHandler}
              onBlur={blurHandler}
              name='confirmPassword'
              value={formData.confirmPassword}
              className={showError("confirmPassword") ? "input-error" : ""}
            />

            <span
              className='toggle-password'
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >{showConfirmPassword ? (<AiOutlineEyeInvisible />) : (<AiOutlineEye />
            )}</span>
          </div>
          {/* show mismatch live as soon as user starts typing confirm password */}
          {
            (showError("confirmPassword") || (formData.confirmPassword && errors.confirmPassword)) &&
            <span className='error-text'>{errors.confirmPassword}</span>
          }
          {
            formData.confirmPassword && !errors.confirmPassword &&
            <span className='success-text'>Passwords match ✓</span>
          }
        </label>

        <Button type='submit'>
          Create a New Account
        </Button>
      </form>
    </div>
  )
}

export default SignUpForm
