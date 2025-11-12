"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import ProductList from "../components/ProductList"
import ProductForm from "../components/ProductForm"
import "../styles/Dashboard.css"

function Dashboard({ user, token, onLogout }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)

  const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api"
  const isAdmin = user?.role === "ADMIN"

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const params = searchTerm ? { search: searchTerm } : {}
      const response = await axios.get(`${API_BASE}/products`, {
        headers: { Authorization: `Bearer ${token}` },
        params,
      })
      setProducts(response.data)
      setError("")
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch products")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [searchTerm])

  const handleProductAdded = () => {
    setShowForm(false)
    fetchProducts()
  }

  const handleProductDeleted = () => {
    fetchProducts()
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Inventory Tracker</h1>
          <p className="user-info">
            Welcome, <span className="username">{user?.username}</span>
            <span className="role-badge">{user?.role}</span>
          </p>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {isAdmin && (
            <button className="add-product-btn" onClick={() => setShowForm(!showForm)}>
              {showForm ? "✕ Cancel" : "+ Add Product"}
            </button>
          )}
        </div>

        {showForm && isAdmin && <ProductForm token={token} onProductAdded={handleProductAdded} apiBase={API_BASE} />}

        {error && <div className="error-banner">{error}</div>}

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <ProductList
            products={products}
            token={token}
            isAdmin={isAdmin}
            onProductDeleted={handleProductDeleted}
            apiBase={API_BASE}
          />
        )}
      </main>
    </div>
  )
}

export default Dashboard
