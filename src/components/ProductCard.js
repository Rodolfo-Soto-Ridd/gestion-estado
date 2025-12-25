// components/ProductCard.js
import React, { memo } from 'react';
import { useProducts } from '../context/ProductContext';

const ProductCard = memo(({ product }) => {
  const { state, toggleFavorite, deleteProduct } = useProducts();
  const isFavorite = state.favorites.includes(product.id);

  const handleDelete = async () => {
    if (window.confirm(`¿Estás seguro de eliminar ${product.name}?`)) {
      try {
        await deleteProduct(product.id);
      } catch (error) {
        alert('Error al eliminar producto');
      }
    }
  };

  return (
    <div className="product-card">
      <div className="product-header">
        <h3>{product.name}</h3>
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => toggleFavorite(product.id)}
          title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
      
      <div className="product-info">
        <p className="category">{product.category}</p>
        <p className="description">{product.description}</p>
        
        <div className="product-details">
          <div className="price-info">
            <span className="label">Precio:</span>
            <span className="price">${product.price.toFixed(2)}</span>
          </div>
          
          <div className="stock-info">
            <span className="label">Stock:</span>
            <span className={`stock ${product.stock < 10 ? 'low' : ''}`}>
              {product.stock} unidades
            </span>
          </div>
        </div>
      </div>
      
      <div className="product-actions">
        <button className="btn-edit">Editar</button>
        <button className="btn-delete" onClick={handleDelete}>
          Eliminar
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;