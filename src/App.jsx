import './styles/App.css'
import Navbar from "./components/Navbar.jsx"
import { Route, Routes } from 'react-router-dom'
import Home from "./pages/Home.jsx"
import About from "./pages/About.jsx"
import Contact from "./pages/Contact.jsx"
import Login from "./pages/Login.jsx"
import SignUp from "./pages/SignUp.jsx"
import Profile from "./pages/Profile.jsx"
import Dashboard from "./pages/Dashboard.jsx"
import Logout from "./pages/Logout.jsx"
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'

function App() {

  const [isLoggedIn, setIsloggedIn] = useState(false)

  return (
    <>
      {/* prop drillig */}
      <Navbar isLoggedIn={isLoggedIn} setIsloggedIn={setIsloggedIn} />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/signup' element={<SignUp isLoggedIn={isLoggedIn} setIsloggedIn={setIsloggedIn} />} />
        <Route path='/login' element={<Login isLoggedIn={isLoggedIn} setIsloggedIn={setIsloggedIn}/>} />
        <Route path='/profile' element={<Profile isLoggedIn={isLoggedIn} />} />
        <Route path='/dashboard' element={<Dashboard isLoggedIn={isLoggedIn} />} />
        {/* <Route path='/logout' element={<Logout isLoggedIn={isLoggedIn} setIsloggedIn={setIsloggedIn} />} /> */}
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
