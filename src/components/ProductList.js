import ProductItem from "./ProductItem"
import "../styles/ProductList.css"

function ProductList({ products, token, isAdmin, onProductDeleted, apiBase }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>No products found. {isAdmin && "Add one to get started!"}</p>
      </div>
    )
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductItem
          key={product._id}
          product={product}
          token={token}
          isAdmin={isAdmin}
          onProductDeleted={onProductDeleted}
          apiBase={apiBase}
        />
      ))}
    </div>
  )
}

export default ProductList
