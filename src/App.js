"use client"

import { useState } from "react"
import "./App.css"
import LoginPage from "./pages/LoginPage"
import Dashboard from "./pages/Dashboard"

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"))

  const handleLogin = (token, userData) => {
    localStorage.setItem("token", token)
    localStorage.setItem("user", JSON.stringify(userData))
    setToken(token)
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setToken(null)
    setUser(null)
  }

  return (
    <div className="App">
      {!token ? <LoginPage onLogin={handleLogin} /> : <Dashboard user={user} token={token} onLogout={handleLogout} />}
    </div>
  )
}

export default App
