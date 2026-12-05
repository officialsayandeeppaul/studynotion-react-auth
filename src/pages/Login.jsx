import React from 'react'
import Template from '../components/Template'
import foregroundImage from "../assets/login-foreground.webp"
import backgroundImage from "../assets/background-image.png"

function Login({isLoggedIn,setIsloggedIn}) {
    return (
        <Template title={"Welcome Back"}
            desc1={"Build skills for today, tomorrow, and beyond."}
            desc2={"Education to future-proof your career."}
            formType={"login"}
            foregroundImage={foregroundImage}
            backgroundImage={backgroundImage}
            setIsloggedIn={setIsloggedIn}

        />
    )
}

export default Login