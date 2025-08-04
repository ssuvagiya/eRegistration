// src/pages/Login.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'

const Login = () => {
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  // const handleLogin = (e) => {
  //   e.preventDefault()
  //   if (userId && password) {
  //     navigate('/dashboard')
  //   } else if(userId === "department" && password === 123){
  //     navigate('/admindashboard')
  //     // alert('Please enter User ID and Password')
  //   }
  //   else{
  //     alert('Please enter User ID and Password')
  //   }
  // }
  const handleLogin = (e) => {
  e.preventDefault();

  if (userId === "department" && password === "123") {
    navigate('/admindashboard');
  } else if (userId && password) {
    navigate('/dashboard');
  } else {
    alert('Please enter User ID and Password');
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-600 to-purple-700">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-lg shadow-xl rounded-xl p-8 w-full max-w-md border border-white/20"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Login Portal
        </h2>

        <div className="mb-5">
          <label className="block text-white text-sm mb-1">User ID</label>
          <input
            type="text"
            className="w-full px-4 py-2 rounded bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter your user ID"
          />
        </div>

        <div className="mb-5 relative">
          <label className="block text-white text-sm mb-1">Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            className="w-full px-4 py-2 pr-10 rounded bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
          <span
            className="absolute top-9 right-3 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeSlashIcon className="h-5 w-5 text-white/70" />
            ) : (
              <EyeIcon className="h-5 w-5 text-white/70" />
            )}
          </span>
        </div>

        <div className="mb-5 text-right">
          <a href="#" className="text-sm text-blue-200 hover:text-white">
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-2 rounded hover:opacity-90 transition"
        >
          Login
        </button>
      </form>
    </div>
  )
}

export default Login
