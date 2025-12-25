// components/ProductList.js
import React, { memo } from 'react';
import ProductCard from './ProductCard';

const ProductList = memo(({ products, title }) => {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>No se encontraron productos</p>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      {title && <h2 className="list-title">{title}</h2>}
      <div className="product-list">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
});

ProductList.displayName = 'ProductList';

export default ProductList;