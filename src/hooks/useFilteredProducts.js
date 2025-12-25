// hooks/useFilteredProducts.js
import { useMemo } from 'react';
import { useProducts } from '../context/ProductContext';

export function useFilteredProducts() {
  const { state } = useProducts();
  const { products, filters, favorites } = state;

  // Memoizar productos filtrados para evitar recálculos innecesarios
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Filtro de búsqueda
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = 
          product.name.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower);
        
        if (!matchesSearch) return false;
      }

      // Filtro de categoría
      if (filters.category && product.category !== filters.category) {
        return false;
      }

      // Filtro de precio
      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }

      return true;
    });
  }, [products, filters]);

  // Memoizar productos favoritos
  const favoriteProducts = useMemo(() => {
    return products.filter(product => favorites.includes(product.id));
  }, [products, favorites]);

  // Memoizar categorías únicas
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(p => p.category))];
    return uniqueCategories.sort();
  }, [products]);

  // Memoizar estadísticas
  const stats = useMemo(() => {
    return {
      total: filteredProducts.length,
      totalValue: filteredProducts.reduce((sum, p) => sum + (p.price * p.stock), 0),
      avgPrice: filteredProducts.length > 0 
        ? filteredProducts.reduce((sum, p) => sum + p.price, 0) / filteredProducts.length 
        : 0,
      totalStock: filteredProducts.reduce((sum, p) => sum + p.stock, 0),
      favoriteCount: favorites.length
    };
  }, [filteredProducts, favorites]);

  return {
    filteredProducts,
    favoriteProducts,
    categories,
    stats
  };
}