"use client"

import { useState } from "react"
import axios from "axios"
import "../styles/ProductItem.css"

function ProductItem({ product, token, isAdmin, onProductDeleted, apiBase }) {
  const [quantity, setQuantity] = useState(product.quantity)
  const [editData, setEditData] = useState({
    name: product.name,
    price: product.price,
    category: product.category,
  })
  const [isEditingStock, setIsEditingStock] = useState(false)
  const [isEditingDetails, setIsEditingDetails] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleUpdateStock = async () => {
    try {
      setLoading(true)
      await axios.put(
        `${apiBase}/products/${product._id}/stock`,
        { quantity: Number.parseInt(quantity) },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setIsEditingStock(false)
    } catch (error) {
      alert(error.response?.data?.error || "Failed to update stock")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateDetails = async () => {
    try {
      setLoading(true)
      await axios.put(`${apiBase}/products/${product._id}`, editData, { headers: { Authorization: `Bearer ${token}` } })
      setIsEditingDetails(false)
    } catch (error) {
      alert(error.response?.data?.error || "Failed to update product")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return
    }

    try {
      setLoading(true)
      await axios.delete(`${apiBase}/products/${product._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      onProductDeleted()
    } catch (error) {
      alert(error.response?.data?.error || "Failed to delete product")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="product-card">
      <div className="product-header">
        {isEditingDetails && isAdmin ? (
          <input
            type="text"
            value={editData.name}
            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
            disabled={loading}
            className="header-edit-input"
          />
        ) : (
          <h3>{product.name}</h3>
        )}
        {isAdmin && (
          <button className="delete-btn" onClick={handleDelete} disabled={loading}>
            ✕
          </button>
        )}
      </div>

      <div className="product-body">
        <div className="product-field">
          <span className="label">Category</span>
          {isEditingDetails && isAdmin ? (
            <input
              type="text"
              value={editData.category}
              onChange={(e) => setEditData({ ...editData, category: e.target.value })}
              disabled={loading}
              className="field-edit-input"
            />
          ) : (
            <span className="value">{product.category}</span>
          )}
        </div>

        <div className="product-field">
          <span className="label">Price</span>
          {isEditingDetails && isAdmin ? (
            <input
              type="number"
              step="0.01"
              value={editData.price}
              onChange={(e) => setEditData({ ...editData, price: e.target.value })}
              disabled={loading}
              className="field-edit-input"
            />
          ) : (
            <span className="value">${product.price.toFixed(2)}</span>
          )}
        </div>

        <div className="product-field">
          <span className="label">Stock Quantity</span>
          {isEditingStock ? (
            <div className="quantity-edit">
              <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} disabled={loading} />
              <button onClick={handleUpdateStock} disabled={loading} className="save-btn">
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          ) : (
            <div className="quantity-display">
              <span className="value">{quantity}</span>
              <button onClick={() => setIsEditingStock(true)} className="edit-btn" disabled={loading}>
                Edit
              </button>
            </div>
          )}
        </div>
      </div>

      {isAdmin && (
        <div className="admin-actions">
          {isEditingDetails ? (
            <>
              <button onClick={handleUpdateDetails} disabled={loading} className="save-btn">
                {loading ? "Saving..." : "Save Details"}
              </button>
              <button onClick={() => setIsEditingDetails(false)} disabled={loading} className="cancel-btn">
                Cancel
              </button>
            </>
          ) : (
            <button onClick={() => setIsEditingDetails(true)} disabled={loading} className="edit-details-btn">
              ✎ Edit Details
            </button>
          )}
        </div>
      )}

      <div className="product-footer">
        <span className={`stock-status ${quantity > 20 ? "high" : quantity > 5 ? "medium" : "low"}`}>
          {quantity > 20 ? "✓ In Stock" : quantity > 5 ? "⚠ Low Stock" : "✕ Critical"}
        </span>
      </div>
    </div>
  )
}

export default ProductItem
