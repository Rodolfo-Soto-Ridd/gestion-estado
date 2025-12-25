// components/ProductForm.js
import React, { useState, memo } from 'react';
import { useProducts } from '../context/ProductContext';

const ProductForm = memo(({ onClose }) => {
  const { createProduct } = useProducts();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (submitting) return;

    // Validación
    if (!formData.name || !formData.price || !formData.category) {
      alert('Por favor completa los campos obligatorios');
      return;
    }

    setSubmitting(true);

    try {
      await createProduct({
        name: formData.name,
        price: parseFloat(formData.price),
        category: formData.category,
        stock: parseInt(formData.stock) || 0,
        description: formData.description
      });

      // Resetear formulario
      setFormData({
        name: '',
        price: '',
        category: '',
        stock: '',
        description: ''
      });

      alert('Producto creado exitosamente');
      if (onClose) onClose();
    } catch (error) {
      alert('Error al crear producto: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="product-form">
      <h2>Crear Nuevo Producto</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nombre *</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={submitting}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Precio *</label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              required
              disabled={submitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock</label>
            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              value={formData.stock}
              onChange={handleChange}
              disabled={submitting}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="category">Categoría *</label>
          <input
            id="category"
            name="category"
            type="text"
            value={formData.category}
            onChange={handleChange}
            required
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            disabled={submitting}
          />
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Creando...' : 'Crear Producto'}
          </button>
          {onClose && (
            <button 
              type="button" 
              className="btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
});

ProductForm.displayName = 'ProductForm';

export default ProductForm;