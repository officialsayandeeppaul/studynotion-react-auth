import Template from '../components/Template'
import foregroundImage from "../assets/register-foreground.webp"
import backgroundImage from "../assets/background-image.png"

function SignUp({isLoggedIn,setIsloggedIn}) {
  return (
    <Template
    title={"Join the millions learning to code with StudyNotion for free"}
    desc1={"Build skills for today, tomorrow, and beyond."}
    desc2={"Education to future-proof your career."}
    formType={"signup"}
    foregroundImage={foregroundImage}
    backgroundImage={backgroundImage}
    setIsloggedIn={setIsloggedIn}
    />
  )
}

export default SignUp