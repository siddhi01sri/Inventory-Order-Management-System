import React from 'react';
import '../styles/OrderForm.css';

export const OrderForm = ({ onSubmit, isLoading, customers, products }) => {
  const [formData, setFormData] = React.useState({
    customer_id: '',
    items: [{ product_id: '', quantity: 1 }],
  });

  const handleCustomerChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      customer_id: parseInt(e.target.value),
    }));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...formData.items];
    updatedItems[index][field] = field === 'quantity' ? parseInt(value) || 1 : parseInt(value);
    setFormData((prev) => ({
      ...prev,
      items: updatedItems,
    }));
  };

  const addItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [...prev.items, { product_id: '', quantity: 1 }],
    }));
  };

  const removeItem = (index) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.customer_id || formData.items.some((item) => !item.product_id)) {
      alert('Please select a customer and at least one product');
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="order-form">
      <div className="form-group">
        <label htmlFor="customer">Select Customer (Required)</label>
        <select
          id="customer"
          value={formData.customer_id}
          onChange={handleCustomerChange}
          required
        >
          <option value="">-- Select a Customer --</option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name} ({customer.email})
            </option>
          ))}
        </select>
      </div>

      <div className="items-section">
        <h3>Order Items</h3>
        {formData.items.map((item, index) => (
          <div key={index} className="order-item">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor={`product-${index}`}>Product</label>
                <select
                  id={`product-${index}`}
                  value={item.product_id}
                  onChange={(e) => handleItemChange(index, 'product_id', e.target.value)}
                  required
                >
                  <option value="">-- Select a Product --</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} (Stock: {product.quantity_in_stock})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor={`quantity-${index}`}>Quantity</label>
                <input
                  type="number"
                  id={`quantity-${index}`}
                  value={item.quantity}
                  onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                  min="1"
                  required
                />
              </div>
              {formData.items.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="remove-btn"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
        <button type="button" onClick={addItem} className="add-item-btn">
          + Add Item
        </button>
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Creating Order...' : 'Create Order'}
      </button>
    </form>
  );
};
