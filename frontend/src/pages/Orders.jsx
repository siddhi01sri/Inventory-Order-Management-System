import React from 'react';
import { Navigation } from '../components/Navigation';
import { OrderForm } from '../components/OrderForm';
import { Table } from '../components/Table';
import { orderService, productService, customerService } from '../services/api';
import '../styles/Orders.css';

export const Orders = () => {
  const [orders, setOrders] = React.useState([]);
  const [customers, setCustomers] = React.useState([]);
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [showForm, setShowForm] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [ordersRes, customersRes, productsRes] = await Promise.all([
        orderService.getAll(0, 1000),
        customerService.getAll(0, 1000),
        productService.getAll(0, 1000),
      ]);
      setOrders(ordersRes.data);
      setCustomers(customersRes.data);
      setProducts(productsRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleCreateOrder = async (formData) => {
    try {
      setSubmitting(true);
      await orderService.create(formData);
      await fetchData();
      setShowForm(false);
    } catch (err) {
      alert(`Error: ${err.response?.data?.detail || err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteOrder = async (id) => {
    if (window.confirm('Are you sure you want to delete this order? This will restore inventory.')) {
      try {
        await orderService.delete(id);
        await fetchData();
      } catch (err) {
        alert(`Error: ${err.message}`);
      }
    }
  };

  const columns = [
    { key: 'id', label: 'Order ID' },
    {
      key: 'customer_id',
      label: 'Customer',
      render: (row) => {
        const customer = customers.find((c) => c.id === row.customer_id);
        return customer ? customer.name : 'Unknown';
      },
    },
    { key: 'order_date', label: 'Date', render: (row) => new Date(row.order_date).toLocaleDateString() },
    { key: 'status', label: 'Status' },
    { key: 'total_amount', label: 'Total', render: (row) => `$${row.total_amount.toFixed(2)}` },
  ];

  return (
    <div>
      <Navigation currentPage="orders" />
      <div className="orders-container">
        <div className="header">
          <h1>Orders</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="primary-btn"
          >
            {showForm ? 'Cancel' : '+ Create Order'}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {showForm && (
          <div className="form-section">
            <h2>Create New Order</h2>
            <OrderForm
              onSubmit={handleCreateOrder}
              isLoading={submitting}
              customers={customers}
              products={products}
            />
          </div>
        )}

        <Table
          columns={columns}
          data={orders}
          onDelete={handleDeleteOrder}
          loading={loading}
        />
      </div>
    </div>
  );
};
