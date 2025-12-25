// services/api.js
// Servicio de API simulado (puede reemplazarse con axios real)

// Datos de ejemplo
const mockProducts = [
  { id: 1, name: 'Laptop HP', price: 899.99, category: 'Electrónica', stock: 15, description: 'Laptop potente para trabajo y estudio' },
  { id: 2, name: 'Mouse Logitech', price: 29.99, category: 'Accesorios', stock: 50, description: 'Mouse inalámbrico ergonómico' },
  { id: 3, name: 'Teclado Mecánico', price: 79.99, category: 'Accesorios', stock: 30, description: 'Teclado mecánico RGB' },
  { id: 4, name: 'Monitor Samsung 27"', price: 299.99, category: 'Electrónica', stock: 20, description: 'Monitor Full HD con tecnología IPS' },
  { id: 5, name: 'Webcam Logitech', price: 69.99, category: 'Accesorios', stock: 25, description: 'Webcam Full HD 1080p' },
  { id: 6, name: 'Auriculares Sony', price: 149.99, category: 'Audio', stock: 40, description: 'Auriculares con cancelación de ruido' },
  { id: 7, name: 'SSD Samsung 1TB', price: 119.99, category: 'Almacenamiento', stock: 35, description: 'Disco sólido de alta velocidad' },
  { id: 8, name: 'Router TP-Link', price: 89.99, category: 'Redes', stock: 28, description: 'Router Wi-Fi 6 de doble banda' },
  { id: 9, name: 'Impresora Canon', price: 199.99, category: 'Oficina', stock: 12, description: 'Impresora multifunción a color' },
  { id: 10, name: 'Tablet Samsung', price: 349.99, category: 'Electrónica', stock: 18, description: 'Tablet Android con pantalla AMOLED' }
];

// Simular delay de red
const delay = (ms = 1000) => new Promise(resolve => setTimeout(resolve, ms));

export const productsAPI = {
  // Obtener todos los productos
  async getAll() {
    await delay(800);
    return { data: [...mockProducts] };
  },

  // Obtener producto por ID
  async getById(id) {
    await delay(500);
    const product = mockProducts.find(p => p.id === id);
    if (!product) {
      throw new Error('Producto no encontrado');
    }
    return { data: product };
  },

  // Crear nuevo producto
  async create(product) {
    await delay(600);
    const newProduct = {
      ...product,
      id: Math.max(...mockProducts.map(p => p.id)) + 1
    };
    mockProducts.push(newProduct);
    return { data: newProduct };
  },

  // Actualizar producto
  async update(id, updates) {
    await delay(600);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Producto no encontrado');
    }
    mockProducts[index] = { ...mockProducts[index], ...updates };
    return { data: mockProducts[index] };
  },

  // Eliminar producto
  async delete(id) {
    await delay(500);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Producto no encontrado');
    }
    mockProducts.splice(index, 1);
    return { data: { success: true } };
  },

  // Buscar productos
  async search(query) {
    await delay(600);
    const results = mockProducts.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
    return { data: results };
  }
};