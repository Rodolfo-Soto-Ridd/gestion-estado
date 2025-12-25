# Sistema de Gestión de Productos con React

Sistema completo de gestión de productos implementando las mejores prácticas de React con hooks avanzados, Context API, cache inteligente y persistencia de datos.

## 🚀 Características Implementadas

### 1. **Estado Global con Context API**
- ✅ Context centralizado con `useReducer` para gestión de estado
- ✅ Acciones CRUD completas (Create, Read, Update, Delete)
- ✅ Estados de carga y error integrados
- ✅ Hook personalizado `useProducts()` para acceso fácil

### 2. **Sistema de Cache Inteligente**
- ✅ Cache en memoria con TTL de 5 minutos
- ✅ Persistencia en localStorage como backup
- ✅ Invalidación automática al modificar datos
- ✅ Recuperación desde localStorage en caso de error de red

### 3. **Optimización con Memoización**
- ✅ Componentes memoizados con `React.memo`
- ✅ Hook personalizado `useFilteredProducts` con `useMemo`
- ✅ Cálculos optimizados para filtros, estadísticas y búsquedas
- ✅ Prevención de re-renders innecesarios

### 4. **Sistema de Persistencia**
- ✅ Filtros persistentes en localStorage
- ✅ **Sistema de Favoritos** que persiste entre sesiones
- ✅ **Sincronización en tiempo real entre pestañas** usando eventos
- ✅ Recuperación automática del estado al recargar

## 📦 Estructura del Proyecto

```
gestion-estado/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Filters.js          # Componente de filtros memoizado
│   │   ├── ProductCard.js      # Tarjeta de producto memoizada
│   │   ├── ProductForm.js      # Formulario para crear productos
│   │   ├── ProductList.js      # Lista de productos memoizada
│   │   └── Stats.js            # Estadísticas memoizadas
│   ├── context/
│   │   └── ProductContext.js   # Context API con useReducer
│   ├── hooks/
│   │   └── useFilteredProducts.js  # Hook personalizado con useMemo
│   ├── services/
│   │   └── api.js              # Servicios de API simulados
│   ├── utils/
│   │   ├── cache.js            # Sistema de cache con TTL
│   │   └── storage.js          # Utilidades de localStorage + sync
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json
```

## 🎯 Sistema de Favoritos (Ejercicio Resuelto)

### Características del Sistema de Favoritos:

1. **Persistencia entre sesiones**
   - Los favoritos se guardan en `localStorage`
   - Se recuperan automáticamente al recargar la página
   - Sobreviven al cerrar y abrir el navegador

2. **Sincronización entre pestañas**
   - Cambios en favoritos se propagan instantáneamente
   - Usa eventos `storage` nativos del navegador
   - Eventos personalizados para cambios en la misma pestaña

3. **Integración con el estado global**
   - Gestión a través de Context API
   - Acción `TOGGLE_FAVORITE` en el reducer
   - Actualización automática del localStorage

### Cómo funciona:

```javascript
// 1. Al hacer clic en el botón de favorito
toggleFavorite(productId);

// 2. El Context actualiza el estado
dispatch({ type: ACTIONS.TOGGLE_FAVORITE, payload: productId });

// 3. El reducer guarda en localStorage
storage.set(STORAGE_KEYS.FAVORITES, newFavorites);

// 4. Todas las pestañas reciben el evento
window.addEventListener('storage', handler);

// 5. Se actualiza el UI en todas las pestañas
dispatch({ type: ACTIONS.SET_FAVORITES, payload: value });
```

## 🛠️ Instalación y Ejecución

### Requisitos previos:
- Node.js (v14 o superior)
- npm o yarn

### Pasos de instalación:

1. **Instalar dependencias:**
```bash
cd gestion-estado
npm install
```

2. **Iniciar el servidor de desarrollo:**
```bash
npm start
```

3. **Abrir en el navegador:**
   - La aplicación se abrirá automáticamente en `http://localhost:3000`
   - Para probar la sincronización, abre múltiples pestañas

## 📋 Funcionalidades Disponibles

### Gestión de Productos
- ✅ **Ver todos los productos** con información detallada
- ✅ **Crear nuevos productos** mediante formulario modal
- ✅ **Eliminar productos** con confirmación
- ✅ **Actualizar en tiempo real** con botón de refresh

### Filtros Avanzados
- 🔍 **Búsqueda por texto** (nombre, categoría, descripción)
- 📂 **Filtro por categoría**
- 💰 **Rango de precio** (mínimo y máximo)
- 🧹 **Limpiar filtros** con un clic

### Sistema de Favoritos
- ⭐ **Marcar/Desmarcar favoritos** con un clic
- 📑 **Pestaña de favoritos** dedicada
- 💾 **Persistencia automática** entre sesiones
- 🔄 **Sincronización** entre pestañas abiertas

### Estadísticas
- 📊 **Total de productos** filtrados
- 💵 **Precio promedio**
- 📦 **Stock total**
- 💰 **Valor del inventario**
- ⭐ **Contador de favoritos**

## 🧪 Prueba la Sincronización

Para probar que los favoritos se sincronizan entre pestañas:

1. Abre `http://localhost:3000` en una pestaña
2. Abre otra pestaña con la misma URL
3. Marca un producto como favorito en una pestaña
4. **Observa cómo el cambio se refleja instantáneamente en la otra pestaña**
5. Ve a la pestaña "Favoritos" en ambas ventanas
6. Cierra todas las pestañas y vuelve a abrir
7. **Los favoritos seguirán ahí** (persistencia)

## 🎨 Tecnologías y Conceptos Utilizados

### React Hooks Avanzados
- `useReducer` - Gestión de estado complejo
- `useMemo` - Optimización de cálculos
- `useCallback` - Optimización de funciones
- `useEffect` - Efectos secundarios
- `useContext` - Consumo de contexto

### Patrones de Diseño
- **Context API** - Estado global
- **Reducer Pattern** - Gestión predecible de estado
- **Custom Hooks** - Lógica reutilizable
- **Memoization** - Optimización de performance
- **Observer Pattern** - Sincronización entre pestañas

### Optimizaciones
- `React.memo` - Prevención de re-renders
- Cache en memoria con TTL
- Lazy loading de datos
- Debouncing de filtros (opcional)

## 📚 Estructura del Estado

```javascript
{
  products: [],           // Array de productos
  favorites: [],          // Array de IDs favoritos
  filters: {
    search: '',           // Búsqueda de texto
    category: '',         // Categoría seleccionada
    minPrice: 0,          // Precio mínimo
    maxPrice: Infinity    // Precio máximo
  },
  loading: false,         // Estado de carga
  error: null            // Mensajes de error
}
```

## 🔧 Configuración del Cache

El sistema de cache está configurado con:
- **TTL (Time To Live):** 5 minutos
- **Almacenamiento:** Memoria + localStorage como backup
- **Invalidación:** Automática en operaciones CRUD

Para cambiar el TTL, edita `/src/utils/cache.js`:
```javascript
this.ttl = 5 * 60 * 1000; // Cambiar a los milisegundos deseados
```

## 🌟 Ventajas de esta Implementación

1. **Performance optimizada** - Mínimos re-renders gracias a memoización
2. **Experiencia de usuario mejorada** - Cache reduce tiempos de carga
3. **Persistencia robusta** - Los datos sobreviven a recargas
4. **Sincronización multi-pestaña** - Consistencia en tiempo real
5. **Código mantenible** - Separación clara de responsabilidades
6. **Escalable** - Fácil de extender con nuevas features

## 🚀 Próximas Mejoras Sugeridas

- [ ] Implementar edición inline de productos
- [ ] Agregar sistema de categorías dinámicas
- [ ] Implementar paginación para grandes datasets
- [ ] Agregar ordenamiento personalizado
- [ ] Exportar/Importar productos (CSV/JSON)
- [ ] Sistema de notificaciones toast
- [ ] Modo oscuro
- [ ] Búsqueda con debouncing
- [ ] Validación de formularios más robusta
- [ ] Tests unitarios con Jest y React Testing Library

## 📝 Notas Técnicas

### Cache vs localStorage
- **Cache:** Rápido, en memoria, con TTL automático
- **localStorage:** Persistente, más lento, sin límite de tiempo
- **Estrategia:** Usar cache primero, localStorage como backup

### Sincronización entre pestañas
El sistema usa dos mecanismos:
1. **storage event** - Para cambios desde otras pestañas
2. **Custom events** - Para cambios en la misma pestaña

### Memoización
Los componentes y cálculos están memoizados para:
- Evitar re-renders innecesarios
- Optimizar cálculos costosos
- Mejorar la performance general

## 🤝 Contribuciones

Este es un proyecto educativo. Siéntete libre de:
- Hacer fork del proyecto
- Proponer mejoras
- Reportar issues
- Agregar nuevas features

## 📄 Licencia

MIT License - Libre para uso educativo y comercial.

---

**Desarrollado como ejemplo de implementación de React con hooks avanzados y gestión de estado compleja.**