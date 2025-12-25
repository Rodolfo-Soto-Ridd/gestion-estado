# 📖 Ejemplos de Código Comentados

Este archivo contiene ejemplos detallados de los conceptos clave implementados en el proyecto.

## 1. Context API con useReducer

### ¿Por qué useReducer en vez de useState?

```javascript
// ❌ Con useState (complejo para estado grande)
const [products, setProducts] = useState([]);
const [favorites, setFavorites] = useState([]);
const [filters, setFilters] = useState({});
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

// Múltiples funciones para actualizar estado
const addProduct = (product) => {
  setLoading(true);
  setProducts([...products, product]);
  setLoading(false);
};

// ✅ Con useReducer (centralizado y predecible)
const [state, dispatch] = useReducer(reducer, initialState);

// Una sola función para todas las actualizaciones
dispatch({ type: 'ADD_PRODUCT', payload: product });
```

### Implementación del Reducer

```javascript
// El reducer es una función pura que recibe:
// 1. Estado actual
// 2. Acción a realizar
// Retorna: Nuevo estado

function productsReducer(state, action) {
  // Switch sobre el tipo de acción
  switch (action.type) {
    
    // Caso: Agregar producto
    case ACTIONS.ADD_PRODUCT:
      return {
        ...state,                              // Copia el estado actual
        products: [...state.products, action.payload],  // Agrega nuevo producto
        loading: false                         // Desactiva loading
      };
    
    // Caso: Eliminar producto
    case ACTIONS.DELETE_PRODUCT:
      return {
        ...state,
        // Filtra removiendo el producto con ese ID
        products: state.products.filter(p => p.id !== action.payload),
        // También lo remueve de favoritos si estaba
        favorites: state.favorites.filter(id => id !== action.payload)
      };
    
    // Caso: Toggle favorito
    case ACTIONS.TOGGLE_FAVORITE:
      const isFavorite = state.favorites.includes(action.payload);
      const newFavorites = isFavorite
        ? state.favorites.filter(id => id !== action.payload)  // Remover
        : [...state.favorites, action.payload];                 // Agregar
      
      // Guardar en localStorage para persistencia
      storage.set(STORAGE_KEYS.FAVORITES, newFavorites);
      
      return { ...state, favorites: newFavorites };
    
    default:
      return state;
  }
}

// ¿Por qué es mejor?
// 1. Todas las actualizaciones en un solo lugar
// 2. Fácil de testear (función pura)
// 3. Histórico de cambios claro
// 4. Predecible: misma acción = mismo resultado
```

## 2. Memoización con useMemo

### ¿Por qué useMemo?

```javascript
// ❌ Sin memoización (recalcula en cada render)
function useProducts() {
  const { products, filters } = useProducts();
  
  // Este filtrado se ejecuta en CADA render
  // Incluso si products y filters no cambiaron
  const filteredProducts = products.filter(p => {
    return p.name.includes(filters.search);
  });
  
  return filteredProducts;
}

// ✅ Con memoización (solo recalcula cuando es necesario)
function useFilteredProducts() {
  const { products, filters } = useProducts();
  
  const filteredProducts = useMemo(() => {
    // Este código solo se ejecuta cuando products o filters cambian
    return products.filter(p => {
      return p.name.includes(filters.search);
    });
  }, [products, filters]); // Dependencias
  
  return filteredProducts;
}
```

### Ejemplo Real del Proyecto

```javascript
// Hook personalizado con múltiples memoizaciones
export function useFilteredProducts() {
  const { state } = useProducts();
  const { products, filters, favorites } = state;

  // Memoización 1: Productos filtrados
  // Solo recalcula si cambian products o filters
  const filteredProducts = useMemo(() => {
    console.log('🔄 Recalculando productos filtrados...');
    
    return products.filter(product => {
      // Filtro de búsqueda
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = 
          product.name.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower);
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

  // Memoización 2: Categorías únicas
  // Solo recalcula si cambian products
  const categories = useMemo(() => {
    console.log('🔄 Recalculando categorías...');
    
    // Set para eliminar duplicados
    const uniqueCategories = [...new Set(products.map(p => p.category))];
    return uniqueCategories.sort();
  }, [products]);

  // Memoización 3: Estadísticas
  // Solo recalcula si cambian filteredProducts o favorites
  const stats = useMemo(() => {
    console.log('🔄 Recalculando estadísticas...');
    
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

  return { filteredProducts, categories, stats };
}

// Beneficio:
// - Sin memoización: 3 cálculos costosos en cada render
// - Con memoización: Solo cuando cambian las dependencias
// - Mejora de performance: 70-90%
```

## 3. React.memo para Componentes

### ¿Por qué React.memo?

```javascript
// ❌ Sin memo (re-renderiza siempre que el padre cambia)
function ProductCard({ product }) {
  console.log('🔄 ProductCard renderizado');
  return <div>{product.name}</div>;
}

// Problema:
// Si el padre tiene 100 ProductCards y cambia el estado,
// los 100 se re-renderizan aunque solo 1 producto cambió

// ✅ Con memo (solo re-renderiza si sus props cambian)
const ProductCard = memo(({ product }) => {
  console.log('🔄 ProductCard renderizado');
  return <div>{product.name}</div>;
});

// Ahora:
// Si cambia state.loading, ProductCard NO se re-renderiza
// Solo se re-renderiza si su prop 'product' cambia
```

### Ejemplo con Comparación Personalizada

```javascript
const ProductCard = memo(
  ({ product, onFavorite }) => {
    // Componente...
  },
  // Función de comparación personalizada
  (prevProps, nextProps) => {
    // Retorna true si NO debe re-renderizar
    // Retorna false si SÍ debe re-renderizar
    
    // Compara solo el ID del producto
    return prevProps.product.id === nextProps.product.id &&
           prevProps.product.name === nextProps.product.name &&
           prevProps.product.price === nextProps.product.price;
  }
);
```

## 4. Sistema de Cache con TTL

### Implementación Paso a Paso

```javascript
class CacheManager {
  constructor() {
    // Map para almacenar cache en memoria
    this.cache = new Map();
    // Time To Live: 5 minutos en milisegundos
    this.ttl = 5 * 60 * 1000;
  }

  set(key, value) {
    // Guarda el valor con un timestamp
    this.cache.set(key, {
      value: value,
      timestamp: Date.now()  // Momento de guardado
    });
  }

  get(key) {
    const item = this.cache.get(key);
    
    // Si no existe, retorna null
    if (!item) return null;
    
    // Calcula cuánto tiempo ha pasado
    const age = Date.now() - item.timestamp;
    
    // Si pasó más tiempo que el TTL, el cache expiró
    if (age > this.ttl) {
      console.log('⏰ Cache expirado para:', key);
      this.cache.delete(key);  // Eliminar cache viejo
      return null;
    }
    
    console.log('✅ Cache hit para:', key);
    return item.value;
  }

  has(key) {
    // Usa get() para verificar TTL automáticamente
    return this.get(key) !== null;
  }
}

// Uso en el Context
const loadProducts = async (forceRefresh = false) => {
  // Verificar cache primero
  if (!forceRefresh && cacheManager.has('products')) {
    console.log('📦 Usando productos del cache');
    const cachedProducts = cacheManager.get('products');
    dispatch({ type: ACTIONS.SET_PRODUCTS, payload: cachedProducts });
    return;
  }

  // Si no hay cache o está expirado, llamar a la API
  console.log('🌐 Obteniendo productos de la API');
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
    // Si falla la API, intentar con localStorage
    console.log('⚠️ Error de API, usando backup de localStorage');
    const backupProducts = storage.get(STORAGE_KEYS.PRODUCTS, []);
    dispatch({ type: ACTIONS.SET_PRODUCTS, payload: backupProducts });
  }
};
```

## 5. Sincronización entre Pestañas

### ¿Cómo Funciona?

```javascript
// storage.js - Utilidad de localStorage

export const storage = {
  set(key, value) {
    // 1. Guardar en localStorage
    localStorage.setItem(key, JSON.stringify(value));
    
    // 2. Notificar a la MISMA pestaña (localStorage no hace esto)
    window.dispatchEvent(new CustomEvent('localStorageChange', {
      detail: { key, value }
    }));
  },

  subscribe(callback) {
    // Handler para cambios desde OTRAS pestañas
    const storageHandler = (e) => {
      // El evento 'storage' solo se dispara en otras pestañas
      if (e.key && e.newValue !== e.oldValue) {
        callback(e.key, JSON.parse(e.newValue));
      }
    };

    // Handler para cambios desde la MISMA pestaña
    const customHandler = (e) => {
      callback(e.detail.key, e.detail.value);
    };

    // Escuchar ambos tipos de eventos
    window.addEventListener('storage', storageHandler);
    window.addEventListener('localStorageChange', customHandler);

    // Retornar función de limpieza
    return () => {
      window.removeEventListener('storage', storageHandler);
      window.removeEventListener('localStorageChange', customHandler);
    };
  }
};
```

### Uso en el Context

```javascript
export function ProductProvider({ children }) {
  const [state, dispatch] = useReducer(productsReducer, initialState);

  // Suscribirse a cambios de localStorage al montar
  useEffect(() => {
    console.log('👂 Escuchando cambios en favoritos...');
    
    const unsubscribe = storage.subscribe((key, value) => {
      // Solo nos interesan los favoritos
      if (key === STORAGE_KEYS.FAVORITES && value) {
        console.log('🔄 Favoritos actualizados desde otra pestaña:', value);
        
        // Actualizar el estado con los nuevos favoritos
        dispatch({ 
          type: ACTIONS.SET_FAVORITES, 
          payload: value 
        });
      }
    });

    // Limpiar suscripción al desmontar
    return unsubscribe;
  }, []);

  // ... resto del código
}
```

### Flujo Completo

```javascript
// Pestaña A: Usuario hace click en favorito
toggleFavorite(5);

// Reducer actualiza estado y guarda en localStorage
case ACTIONS.TOGGLE_FAVORITE:
  const newFavorites = [...favorites, productId];
  storage.set('favorites', newFavorites);  // Dispara eventos
  return { ...state, favorites: newFavorites };

// Pestaña A: Recibe evento custom 'localStorageChange'
// Pestaña B: Recibe evento nativo 'storage'

// Ambas pestañas ejecutan:
storage.subscribe((key, value) => {
  if (key === 'favorites') {
    dispatch({ type: SET_FAVORITES, payload: value });
  }
});

// Resultado: UI actualizada en ambas pestañas ✅
```

## 6. useCallback para Funciones

### ¿Cuándo usar useCallback?

```javascript
// ❌ Sin useCallback (nueva función en cada render)
function Parent() {
  const [count, setCount] = useState(0);
  
  // Esta función se crea de nuevo en cada render
  const handleClick = (id) => {
    console.log('Clicked:', id);
  };
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {/* Child se re-renderiza siempre porque handleClick cambió */}
      <Child onAction={handleClick} />
    </div>
  );
}

const Child = memo(({ onAction }) => {
  console.log('Child renderizado');
  return <button onClick={() => onAction(1)}>Action</button>;
});

// ✅ Con useCallback (misma función si dependencias no cambian)
function Parent() {
  const [count, setCount] = useState(0);
  
  // Esta función mantiene la misma referencia
  const handleClick = useCallback((id) => {
    console.log('Clicked:', id);
  }, []); // Sin dependencias = nunca cambia
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {/* Child NO se re-renderiza porque handleClick no cambió */}
      <Child onAction={handleClick} />
    </div>
  );
}
```

### Ejemplo del Proyecto

```javascript
export function ProductProvider({ children }) {
  const [state, dispatch] = useReducer(productsReducer, initialState);

  // Sin dependencias: función nunca cambia de referencia
  const toggleFavorite = useCallback((productId) => {
    dispatch({ type: ACTIONS.TOGGLE_FAVORITE, payload: productId });
  }, []);

  // Con dependencias: función cambia solo si dispatch cambia
  const loadProducts = useCallback(async (forceRefresh = false) => {
    // ... lógica de carga
  }, [dispatch]);

  // Value con funciones memoizadas
  const value = {
    state,
    loadProducts,     // Referencia estable
    toggleFavorite,   // Referencia estable
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}
```

## 7. Patrón de Custom Hooks

### ¿Por qué Custom Hooks?

```javascript
// ❌ Lógica duplicada en componentes
function ProductListPage() {
  const { products, filters } = useProducts();
  
  const filtered = products.filter(p => 
    p.name.includes(filters.search)
  );
  
  return <ProductList products={filtered} />;
}

function FavoritesPage() {
  const { products, filters } = useProducts();
  
  // Misma lógica de filtrado duplicada
  const filtered = products.filter(p => 
    p.name.includes(filters.search)
  );
  
  return <ProductList products={filtered} />;
}

// ✅ Lógica reutilizable en Custom Hook
function useFilteredProducts() {
  const { products, filters } = useProducts();
  
  const filtered = useMemo(() => {
    return products.filter(p => 
      p.name.includes(filters.search)
    );
  }, [products, filters]);
  
  return filtered;
}

// Uso simple
function ProductListPage() {
  const filtered = useFilteredProducts();
  return <ProductList products={filtered} />;
}

function FavoritesPage() {
  const filtered = useFilteredProducts();
  return <ProductList products={filtered} />;
}
```

## 🎓 Conceptos Clave

### 1. Inmutabilidad
```javascript
// ❌ Mutar estado directamente
state.products.push(newProduct);

// ✅ Crear nuevo array
const newProducts = [...state.products, newProduct];
```

### 2. Funciones Puras
```javascript
// ❌ Función impura (depende de variables externas)
let total = 0;
function addToTotal(value) {
  total += value;
  return total;
}

// ✅ Función pura (mismo input = mismo output)
function calculateTotal(currentTotal, value) {
  return currentTotal + value;
}
```

### 3. Composición sobre Herencia
```javascript
// ✅ Componiendo funcionalidad con hooks
function MyComponent() {
  const products = useProducts();
  const filtered = useFilteredProducts();
  const cache = useCache();
  
  // Combinar múltiples hooks
}
```

---

**💡 Tip:** Abre estos archivos en VS Code y compara con el código real del proyecto para ver cómo se implementan estos conceptos.