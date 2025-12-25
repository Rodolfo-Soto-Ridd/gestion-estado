# 🚀 Guía de Inicio Rápido en Visual Studio Code

## Paso 1: Abrir el proyecto en VS Code

1. Abre Visual Studio Code
2. Ve a **File → Open Folder...**
3. Selecciona la carpeta `gestion-estado`
4. Click en "Select Folder"

## Paso 2: Abrir la terminal integrada

- **Windows/Linux:** `Ctrl + ñ` o `Ctrl + '`
- **Mac:** `Cmd + ñ` o `Cmd + '`
- O ve a **Terminal → New Terminal** en el menú

## Paso 3: Instalar dependencias

En la terminal integrada, ejecuta:

```bash
npm install
```

⏱️ Esto tomará unos minutos. Espera a que termine completamente.

## Paso 4: Iniciar el servidor de desarrollo

Una vez terminada la instalación, ejecuta:

```bash
npm start
```

✅ El navegador se abrirá automáticamente en `http://localhost:3000`

## Paso 5: Probar la sincronización entre pestañas

1. Con la aplicación corriendo en el navegador
2. Abre una **nueva pestaña** del navegador
3. Ve a `http://localhost:3000` en la nueva pestaña
4. En una pestaña, marca un producto como favorito (★)
5. **Observa cómo el cambio aparece instantáneamente en la otra pestaña**
6. Ve a la sección "Favoritos" en ambas pestañas
7. Cierra el navegador completamente
8. Vuelve a abrir `http://localhost:3000`
9. **Los favoritos seguirán ahí** ✅

## 🎯 Características para Probar

### 1. Sistema de Favoritos
- Click en ★ para agregar/quitar favoritos
- Los cambios se sincronizan entre pestañas
- Persisten al recargar la página

### 2. Filtros
- Buscar por nombre, categoría o descripción
- Filtrar por categoría específica
- Establecer rango de precios
- Los filtros persisten al recargar

### 3. Gestión de Productos
- Click en "+ Nuevo Producto" para crear
- Click en "Eliminar" para borrar (con confirmación)
- Click en "🔄 Actualizar" para refrescar datos

### 4. Estadísticas en Tiempo Real
- Total de productos
- Precio promedio
- Stock total
- Valor del inventario
- Contador de favoritos

### 5. Cache Inteligente
- Primera carga: obtiene datos de la API (tarda ~800ms)
- Siguientes cargas: usa cache (instantáneo)
- Cache expira en 5 minutos
- Fallback a localStorage si hay error

## 📁 Estructura de Archivos en VS Code

```
gestion-estado/
├── 📂 public/
│   └── index.html              # HTML base
├── 📂 src/
│   ├── 📂 components/          # Componentes React
│   │   ├── Filters.js
│   │   ├── ProductCard.js
│   │   ├── ProductForm.js
│   │   ├── ProductList.js
│   │   └── Stats.js
│   ├── 📂 context/             # Estado global
│   │   └── ProductContext.js   # ⭐ Context API + useReducer
│   ├── 📂 hooks/               # Hooks personalizados
│   │   └── useFilteredProducts.js  # ⚡ Memoización
│   ├── 📂 services/            # Servicios API
│   │   └── api.js
│   ├── 📂 utils/               # Utilidades
│   │   ├── cache.js           # 💾 Sistema de cache
│   │   └── storage.js         # 🔄 Persistencia + sync
│   ├── App.js                  # Componente principal
│   ├── App.css                 # Estilos
│   └── index.js                # Punto de entrada
├── 📄 README.md                # Documentación completa
├── 📄 ARCHITECTURE.md          # Guía de arquitectura
└── 📄 package.json             # Dependencias

⭐ = Archivo clave para entender el sistema
```

## 🔍 Archivos Clave para Revisar

1. **`src/context/ProductContext.js`**
   - Estado global con useReducer
   - Todas las acciones CRUD
   - Sistema de sincronización

2. **`src/utils/storage.js`**
   - Implementación de sincronización entre pestañas
   - Wrapper de localStorage
   - Sistema de eventos

3. **`src/hooks/useFilteredProducts.js`**
   - Memoización con useMemo
   - Optimización de filtros
   - Cálculo de estadísticas

4. **`src/utils/cache.js`**
   - Cache en memoria con TTL
   - Gestión del ciclo de vida

## 🛠️ Comandos Útiles en la Terminal

```bash
# Iniciar servidor de desarrollo
npm start

# Detener el servidor
Ctrl + C (en la terminal)

# Ver versión de Node
node --version

# Ver versión de npm
npm --version

# Limpiar cache de npm (si hay problemas)
npm cache clean --force
```

## 🐛 Solución de Problemas Comunes

### Error: "npm command not found"
**Solución:** Instala Node.js desde https://nodejs.org/

### Error: "Port 3000 is already in use"
**Solución:** 
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Error al instalar dependencias
**Solución:**
```bash
# Eliminar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### La aplicación no se actualiza
**Solución:**
- Guarda el archivo (Ctrl+S)
- Si no se recarga, presiona F5 en el navegador
- O detén el servidor (Ctrl+C) e inicia de nuevo (npm start)

## 📚 Recursos Adicionales

- **README.md** - Documentación completa del proyecto
- **ARCHITECTURE.md** - Explicación detallada de la arquitectura
- Comentarios en el código para entender cada función
- [React Documentation](https://react.dev/)
- [React Hooks](https://react.dev/reference/react)

## ✅ Checklist de Verificación

- [ ] Node.js instalado (v14+)
- [ ] VS Code abierto con el proyecto
- [ ] Terminal integrada abierta
- [ ] `npm install` ejecutado exitosamente
- [ ] `npm start` ejecutado
- [ ] Aplicación abierta en `http://localhost:3000`
- [ ] Probado sistema de favoritos
- [ ] Probado sincronización entre pestañas
- [ ] Verificado persistencia al recargar

## 💡 Tips de VS Code

1. **Buscar archivos rápidamente:**
   - `Ctrl+P` (Windows/Linux) o `Cmd+P` (Mac)
   - Escribe el nombre del archivo

2. **Buscar en todos los archivos:**
   - `Ctrl+Shift+F` (Windows/Linux) o `Cmd+Shift+F` (Mac)

3. **Formato automático:**
   - `Shift+Alt+F` (Windows/Linux) o `Shift+Option+F` (Mac)

4. **Dividir editor:**
   - `Ctrl+\` para split vertical
   - Útil para ver dos archivos a la vez

5. **Navegación rápida:**
   - `Alt+←` para ir atrás
   - `Alt+→` para ir adelante

## 🎓 Aprendizaje

Este proyecto implementa:
- ✅ Context API con useReducer
- ✅ Hooks personalizados (useFilteredProducts)
- ✅ Memoización (React.memo, useMemo, useCallback)
- ✅ Cache en memoria con TTL
- ✅ Persistencia con localStorage
- ✅ Sincronización entre pestañas
- ✅ Gestión de estado complejo
- ✅ Optimización de performance

**¡Revisa el código y experimenta con las funcionalidades!**

---

¿Problemas? Revisa los archivos README.md y ARCHITECTURE.md para más información.