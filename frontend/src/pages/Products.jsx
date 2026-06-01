import React from 'react';
import { Navigation } from '../components/Navigation';
import { ProductForm } from '../components/ProductForm';
import { Table } from '../components/Table';
import { productService } from '../services/api';
import '../styles/Products.css';

export const Products = () => {
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [showForm, setShowForm] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState(null);
  const [submitting, setSubmitting] = React.useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAll(0, 1000);
      setProducts(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (formData) => {
    try {
      setSubmitting(true);
      if (editingProduct) {
        await productService.update(editingProduct.id, formData);
      } else {
        await productService.create(formData);
      }
      await fetchProducts();
      setShowForm(false);
      setEditingProduct(null);
    } catch (err) {
      alert(`Error: ${err.response?.data?.detail || err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.delete(id);
        await fetchProducts();
      } catch (err) {
        alert(`Error: ${err.message}`);
      }
    }
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'sku', label: 'SKU' },
    { key: 'name', label: 'Name' },
    { key: 'price', label: 'Price', render: (row) => `$${row.price.toFixed(2)}` },
    { key: 'quantity_in_stock', label: 'Stock' },
  ];

  return (
    <div>
      <Navigation currentPage="products" />
      <div className="products-container">
        <div className="header">
          <h1>Products</h1>
          <button
            onClick={() => {
              setEditingProduct(null);
              setShowForm(!showForm);
            }}
            className="primary-btn"
          >
            {showForm ? 'Cancel' : '+ Add Product'}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {showForm && (
          <div className="form-section">
            <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            <ProductForm
              onSubmit={handleAddProduct}
              isLoading={submitting}
              product={editingProduct}
            />
          </div>
        )}

        <Table
          columns={columns}
          data={products}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
          loading={loading}
        />
      </div>
    </div>
  );
};
