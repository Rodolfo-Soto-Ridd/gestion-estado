// components/Filters.js
import React, { memo } from 'react';
import { useProducts } from '../context/ProductContext';
import { useFilteredProducts } from '../hooks/useFilteredProducts';

const Filters = memo(() => {
  const { state, setFilters } = useProducts();
  const { categories } = useFilteredProducts();
  const { filters } = state;

  const handleSearchChange = (e) => {
    setFilters({ search: e.target.value });
  };

  const handleCategoryChange = (e) => {
    setFilters({ category: e.target.value });
  };

  const handlePriceChange = (type, value) => {
    const numValue = value === '' ? (type === 'minPrice' ? 0 : Infinity) : parseFloat(value);
    setFilters({ [type]: numValue });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      minPrice: 0,
      maxPrice: Infinity
    });
  };

  const hasActiveFilters = 
    filters.search || 
    filters.category || 
    filters.minPrice > 0 || 
    filters.maxPrice < Infinity;

  return (
    <div className="filters">
      <h2>Filtros</h2>
      
      <div className="filter-group">
        <label htmlFor="search">Buscar:</label>
        <input
          id="search"
          type="text"
          value={filters.search}
          onChange={handleSearchChange}
          placeholder="Nombre, categoría o descripción..."
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category">Categoría:</label>
        <select
          id="category"
          value={filters.category}
          onChange={handleCategoryChange}
          className="filter-select"
        >
          <option value="">Todas las categorías</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Rango de precio:</label>
        <div className="price-range">
          <input
            type="number"
            value={filters.minPrice === 0 ? '' : filters.minPrice}
            onChange={(e) => handlePriceChange('minPrice', e.target.value)}
            placeholder="Mín"
            min="0"
            step="10"
            className="filter-input small"
          />
          <span>-</span>
          <input
            type="number"
            value={filters.maxPrice === Infinity ? '' : filters.maxPrice}
            onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
            placeholder="Máx"
            min="0"
            step="10"
            className="filter-input small"
          />
        </div>
      </div>

      {hasActiveFilters && (
        <button 
          className="btn-clear-filters"
          onClick={clearFilters}
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
});

Filters.displayName = 'Filters';

export default Filters;