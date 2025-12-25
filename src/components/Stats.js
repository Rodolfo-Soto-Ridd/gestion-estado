// components/Stats.js
import React, { memo } from 'react';
import { useFilteredProducts } from '../hooks/useFilteredProducts';

const Stats = memo(() => {
  const { stats } = useFilteredProducts();

  return (
    <div className="stats">
      <div className="stat-card">
        <div className="stat-value">{stats.total}</div>
        <div className="stat-label">Productos</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-value">${stats.avgPrice.toFixed(2)}</div>
        <div className="stat-label">Precio Promedio</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-value">{stats.totalStock}</div>
        <div className="stat-label">Stock Total</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-value">${stats.totalValue.toFixed(2)}</div>
        <div className="stat-label">Valor Inventario</div>
      </div>
      
      <div className="stat-card highlight">
        <div className="stat-value">★ {stats.favoriteCount}</div>
        <div className="stat-label">Favoritos</div>
      </div>
    </div>
  );
});

Stats.displayName = 'Stats';

export default Stats;