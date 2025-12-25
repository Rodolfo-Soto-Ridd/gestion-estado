// App.js
import React, { useEffect, useState } from 'react';
import { ProductProvider, useProducts } from './context/ProductContext';
import { useFilteredProducts } from './hooks/useFilteredProducts';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import Filters from './components/Filters';
import Stats from './components/Stats';
import './App.css';

function AppContent() {
  const { state, loadProducts, clearError } = useProducts();
  const { filteredProducts, favoriteProducts } = useFilteredProducts();
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'favorites'

  // Cargar productos al montar el componente
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Manejar errores con auto-cierre
  useEffect(() => {
    if (state.error) {
      const timer = setTimeout(() => {
        clearError();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state.error, clearError]);

  const handleRefresh = () => {
    loadProducts(true); // Forzar recarga sin cache
  };

  const productsToShow = activeTab === 'favorites' ? favoriteProducts : filteredProducts;

  return (
    <div className="app">
      <header className="app-header">
        <h1>📦 Sistema de Gestión de Productos</h1>
        <div className="header-actions">
          <button 
            className="btn-refresh"
            onClick={handleRefresh}
            disabled={state.loading}
            title="Recargar productos"
          >
            🔄 {state.loading ? 'Cargando...' : 'Actualizar'}
          </button>
          <button 
            className="btn-new-product"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Cerrar' : '+ Nuevo Producto'}
          </button>
        </div>
      </header>

      {state.error && (
        <div className="error-banner">
          <span>⚠️ {state.error}</span>
          <button onClick={clearError}>✕</button>
        </div>
      )}

      {showForm && (
        <div className="form-modal">
          <div className="form-container">
            <ProductForm onClose={() => setShowForm(false)} />
          </div>
        </div>
      )}

      <Stats />

      <div className="main-content">
        <aside className="sidebar">
          <Filters />
        </aside>

        <main className="content">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              Todos los Productos ({filteredProducts.length})
            </button>
            <button 
              className={`tab ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveTab('favorites')}
            >
              ★ Favoritos ({favoriteProducts.length})
            </button>
          </div>

          {state.loading && state.products.length === 0 ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Cargando productos...</p>
            </div>
          ) : (
            <ProductList 
              products={productsToShow}
              title={activeTab === 'favorites' ? 'Productos Favoritos' : null}
            />
          )}
        </main>
      </div>

      <footer className="app-footer">
        <div className="sync-indicator">
          <span className="sync-dot"></span>
          Sincronizado entre pestañas
        </div>
        <p>Sistema con Context API, Cache y Persistencia</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <ProductProvider>
      <AppContent />
    </ProductProvider>
  );
}

export default App;