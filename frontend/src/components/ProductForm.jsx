import React from 'react';
import '../styles/ProductForm.css';

export const ProductForm = ({ onSubmit, isLoading, product = null }) => {
  const [formData, setFormData] = React.useState(
    product || {
      sku: '',
      name: '',
      description: '',
      price: '',
      quantity_in_stock: '',
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' || name === 'quantity_in_stock' ? parseFloat(value) || '' : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.sku || !formData.name || !formData.price) {
      alert('Please fill in required fields: SKU, Name, and Price');
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="form-group">
        <label htmlFor="sku">SKU (Required)</label>
        <input
          type="text"
          id="sku"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          disabled={!!product}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="name">Product Name (Required)</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="price">Price (Required)</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            step="0.01"
            min="0"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="quantity_in_stock">Initial Stock</label>
          <input
            type="number"
            id="quantity_in_stock"
            name="quantity_in_stock"
            value={formData.quantity_in_stock}
            onChange={handleChange}
            min="0"
          />
        </div>
      </div>
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Saving...' : product ? 'Update Product' : 'Add Product'}
      </button>
    </form>
  );
};
