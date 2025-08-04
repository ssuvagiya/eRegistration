// src/components/Navbar.jsx
import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkStyle =
    'hover:text-yellow-300 transition px-2 py-1 rounded text-sm font-medium'

  return (
    <nav className="bg-indigo-600 text-white px-4 py-2 flex flex-wrap gap-4 justify-center sm:justify-start shadow-sm">
      <NavLink to="/" className={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/dashboard" className={linkStyle}>
        Dashboard
      </NavLink>
      <NavLink to="/profile" className={linkStyle}>
        Profile
      </NavLink>
      <NavLink to="/settings" className={linkStyle}>
        Settings
      </NavLink>
    </nav>
  )
}

export default Navbar
