import React from 'react'
import SignUpForm from './SignUpForm.jsx'
import LoginForm from './LoginForm.jsx'
import Button from './Button.jsx'
import '../styles/Template.css'

function Template({ title, desc1, desc2, formType, setIsloggedIn, foregroundImage, backgroundImage }) {
    return (
        <div className='template-wrapper'>
            <div className='left-section'>
                <h1>
                    {title}
                </h1>
                <p>
                    <span>
                        {desc1}
                    </span>
                    <br />
                    <span>{desc2}</span>
                </p>

                {
                    formType === "signup" ?
                        (<SignUpForm setIsloggedIn={setIsloggedIn} />)
                        :
                        (<LoginForm setIsloggedIn={setIsloggedIn} />)
                }
            </div>

            <div className='right-section'>
                <div className='background-image'>
                    <img src={backgroundImage} alt="background-image" />
                </div>
                <div className='foreground-image'>
                    <img src={foregroundImage} alt="foreground-image" />
                </div>
            </div>
        </div>
    )
}

export default Template