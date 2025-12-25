// context/ProductContext.js
import React, { createContext, useReducer, useContext, useEffect, useCallback } from 'react';
import { productsAPI } from '../services/api';
import { cacheManager } from '../utils/cache';
import { storage, STORAGE_KEYS } from '../utils/storage';

// Tipos de acciones
export const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_PRODUCTS: 'SET_PRODUCTS',
  ADD_PRODUCT: 'ADD_PRODUCT',
  UPDATE_PRODUCT: 'UPDATE_PRODUCT',
  DELETE_PRODUCT: 'DELETE_PRODUCT',
  SET_FILTERS: 'SET_FILTERS',
  TOGGLE_FAVORITE: 'TOGGLE_FAVORITE',
  SET_FAVORITES: 'SET_FAVORITES',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Estado inicial
const initialState = {
  products: [],
  favorites: storage.get(STORAGE_KEYS.FAVORITES, []),
  filters: storage.get(STORAGE_KEYS.FILTERS, {
    search: '',
    category: '',
    minPrice: 0,
    maxPrice: Infinity
  }),
  loading: false,
  error: null
};

// Reducer
function productsReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };

    case ACTIONS.SET_PRODUCTS:
      return { ...state, products: action.payload, loading: false, error: null };

    case ACTIONS.ADD_PRODUCT:
      return { ...state, products: [...state.products, action.payload], loading: false };

    case ACTIONS.UPDATE_PRODUCT:
      return {
        ...state,
        products: state.products.map(p => 
          p.id === action.payload.id ? action.payload : p
        ),
        loading: false
      };

    case ACTIONS.DELETE_PRODUCT:
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload),
        favorites: state.favorites.filter(id => id !== action.payload),
        loading: false
      };

    case ACTIONS.SET_FILTERS:
      const newFilters = { ...state.filters, ...action.payload };
      storage.set(STORAGE_KEYS.FILTERS, newFilters);
      return { ...state, filters: newFilters };

    case ACTIONS.TOGGLE_FAVORITE:
      const isFavorite = state.favorites.includes(action.payload);
      const newFavorites = isFavorite
        ? state.favorites.filter(id => id !== action.payload)
        : [...state.favorites, action.payload];
      
      storage.set(STORAGE_KEYS.FAVORITES, newFavorites);
      return { ...state, favorites: newFavorites };

    case ACTIONS.SET_FAVORITES:
      return { ...state, favorites: action.payload };

    default:
      return state;
  }
}

// Contexto
const ProductContext = createContext();

// Provider
export function ProductProvider({ children }) {
  const [state, dispatch] = useReducer(productsReducer, initialState);

  // Sincronizar favoritos entre pestañas
  useEffect(() => {
    const unsubscribe = storage.subscribe((key, value) => {
      if (key === STORAGE_KEYS.FAVORITES && value) {
        dispatch({ type: ACTIONS.SET_FAVORITES, payload: value });
      }
    });

    return unsubscribe;
  }, []);

  // Cargar productos con cache
  const loadProducts = useCallback(async (forceRefresh = false) => {
    // Verificar cache si no es forzado
    if (!forceRefresh && cacheManager.has('products')) {
      const cachedProducts = cacheManager.get('products');
      dispatch({ type: ACTIONS.SET_PRODUCTS, payload: cachedProducts });
      return;
    }

    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    
    try {
      const response = await productsAPI.getAll();
      const products = response.data;
      
      // Guardar en cache
      cacheManager.set('products', products);
      
      // Guardar en localStorage como backup
      storage.set(STORAGE_KEYS.PRODUCTS, products);
      
      dispatch({ type: ACTIONS.SET_PRODUCTS, payload: products });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      
      // Intentar cargar desde localStorage en caso de error
      const backupProducts = storage.get(STORAGE_KEYS.PRODUCTS, []);
      if (backupProducts.length > 0) {
        dispatch({ type: ACTIONS.SET_PRODUCTS, payload: backupProducts });
      }
    }
  }, []);

  // Crear producto
  const createProduct = useCallback(async (product) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    
    try {
      const response = await productsAPI.create(product);
      dispatch({ type: ACTIONS.ADD_PRODUCT, payload: response.data });
      
      // Invalidar cache
      cacheManager.remove('products');
      
      return response.data;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  }, []);

  // Actualizar producto
  const updateProduct = useCallback(async (id, updates) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    
    try {
      const response = await productsAPI.update(id, updates);
      dispatch({ type: ACTIONS.UPDATE_PRODUCT, payload: response.data });
      
      // Invalidar cache
      cacheManager.remove('products');
      
      return response.data;
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  }, []);

  // Eliminar producto
  const deleteProduct = useCallback(async (id) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    
    try {
      await productsAPI.delete(id);
      dispatch({ type: ACTIONS.DELETE_PRODUCT, payload: id });
      
      // Invalidar cache
      cacheManager.remove('products');
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
      throw error;
    }
  }, []);

  // Alternar favorito
  const toggleFavorite = useCallback((productId) => {
    dispatch({ type: ACTIONS.TOGGLE_FAVORITE, payload: productId });
  }, []);

  // Actualizar filtros
  const setFilters = useCallback((filters) => {
    dispatch({ type: ACTIONS.SET_FILTERS, payload: filters });
  }, []);

  // Limpiar error
  const clearError = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_ERROR });
  }, []);

  const value = {
    state,
    loadProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    toggleFavorite,
    setFilters,
    clearError
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

// Hook personalizado
export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts debe usarse dentro de ProductProvider');
  }
  return context;
}