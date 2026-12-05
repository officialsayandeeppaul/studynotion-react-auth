import React, { useState } from 'react'
import logo from "../assets/logo.png"
import { NavLink, Link } from 'react-router-dom'
import Button from './Button'
import '../styles/Navbar.css'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'


function Navbar({ isLoggedIn, setIsloggedIn }) {
    const navigate = useNavigate()

    // controls the mobile menu (hamburger)
    const [menuOpen, setMenuOpen] = useState(false)

    function closeMenu() {
        setMenuOpen(false)
    }

    function logoutHandler() {
        console.log("Inside logout Handler of Navbar")
        setIsloggedIn(false)
        closeMenu()
        toast.success("Logged Out Successfully")
        navigate("/")
    }

    return (
        <div className="navbar">
            <Link to='/' onClick={closeMenu}>
                <img src={logo} alt="logo" />
            </Link>

            <button
                type='button'
                className='menu-toggle'
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
            >
                {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
            </button>

            <nav className={menuOpen ? "open" : ""}>
                <ul className='nav-links'>
                    <li><NavLink to='/' onClick={closeMenu}>Home</NavLink></li>
                    <li><NavLink to='/about' onClick={closeMenu}>About</NavLink></li>
                    <li><NavLink to='/contact' onClick={closeMenu}>Contact</NavLink></li>
                </ul>

                <ul className='nav-actions'>
                    {
                        !isLoggedIn &&
                        <li>
                            <NavLink to="/signup" onClick={closeMenu}>
                                <Button>Register</Button>
                            </NavLink>
                        </li>
                    }
                    {
                        !isLoggedIn &&
                        <li>
                            <NavLink to="/login" onClick={closeMenu}>
                                <Button>Log In</Button>
                            </NavLink>
                        </li>
                    }
                    {
                        isLoggedIn &&
                        <li>
                            <NavLink to="/profile" onClick={closeMenu}>
                                <Button>Profile</Button>
                            </NavLink>
                        </li>
                    }
                    {
                        isLoggedIn &&
                        <li>
                            <Button onClick={logoutHandler}>Log Out</Button>
                        </li>
                    }
                </ul>
            </nav>
        </div>
    )
}

export default Navbar
