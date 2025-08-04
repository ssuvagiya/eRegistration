// src/components/Header.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <header className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white px-4 py-4 flex flex-col sm:flex-row justify-between items-center shadow-md">
      <h1 className="text-xl font-semibold tracking-wide">Admin Dashboard</h1>
      <button
        onClick={handleLogout}
        className="mt-2 sm:mt-0 bg-red-500 hover:bg-red-600 transition px-4 py-1 rounded text-sm shadow"
      >
        Logout
      </button>
    </header>
  )
}

export default Header
