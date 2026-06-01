import React from 'react';
import { Navigation } from '../components/Navigation';
import { CustomerForm } from '../components/CustomerForm';
import { Table } from '../components/Table';
import { customerService } from '../services/api';
import '../styles/Customers.css';

export const Customers = () => {
  const [customers, setCustomers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [showForm, setShowForm] = React.useState(false);
  const [editingCustomer, setEditingCustomer] = React.useState(null);
  const [submitting, setSubmitting] = React.useState(false);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await customerService.getAll(0, 1000);
      setCustomers(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchCustomers();
  }, []);

  const handleAddCustomer = async (formData) => {
    try {
      setSubmitting(true);
      if (editingCustomer) {
        await customerService.update(editingCustomer.id, formData);
      } else {
        await customerService.create(formData);
      }
      await fetchCustomers();
      setShowForm(false);
      setEditingCustomer(null);
    } catch (err) {
      alert(`Error: ${err.response?.data?.detail || err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  const handleDeleteCustomer = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await customerService.delete(id);
        await fetchCustomers();
      } catch (err) {
        alert(`Error: ${err.message}`);
      }
    }
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'city', label: 'City' },
  ];

  return (
    <div>
      <Navigation currentPage="customers" />
      <div className="customers-container">
        <div className="header">
          <h1>Customers</h1>
          <button
            onClick={() => {
              setEditingCustomer(null);
              setShowForm(!showForm);
            }}
            className="primary-btn"
          >
            {showForm ? 'Cancel' : '+ Add Customer'}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {showForm && (
          <div className="form-section">
            <h2>{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h2>
            <CustomerForm
              onSubmit={handleAddCustomer}
              isLoading={submitting}
              customer={editingCustomer}
            />
          </div>
        )}

        <Table
          columns={columns}
          data={customers}
          onEdit={handleEditCustomer}
          onDelete={handleDeleteCustomer}
          loading={loading}
        />
      </div>
    </div>
  );
};
