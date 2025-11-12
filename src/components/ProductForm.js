"use client"

import { useState } from "react"
import axios from "axios"
import "../styles/ProductForm.css"

function ProductForm({ token, onProductAdded, apiBase }) {
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    price: "",
    category: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!formData.name || !formData.quantity || !formData.price || !formData.category) {
      setError("All fields are required")
      return
    }

    try {
      setLoading(true)
      await axios.post(`${apiBase}/products`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      })

      setFormData({
        name: "",
        quantity: "",
        price: "",
        category: "",
      })
      onProductAdded()
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add product")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>

      {error && <div className="form-error">{error}</div>}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="name">Product Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            id="category"
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g., Electronics"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Price</label>
          <input
            id="price"
            type="number"
            step="0.01"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Initial Quantity</label>
          <input
            id="quantity"
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="0"
            disabled={loading}
          />
        </div>
      </div>

      <button type="submit" className="form-submit" disabled={loading}>
        {loading ? "Adding Product..." : "Add Product"}
      </button>
    </form>
  )
}

export default ProductForm
