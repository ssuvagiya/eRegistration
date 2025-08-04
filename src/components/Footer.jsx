// src/components/Footer.jsx
import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white text-center py-4 text-sm shadow-inner mt-6">
      &copy; {new Date().getFullYear()} Admin Portal. All rights reserved.
    </footer>
  )
}

export default Footer
