import React from 'react';
import { Navigation } from '../components/Navigation';
import { Table } from '../components/Table';
import { inventoryService, productService } from '../services/api';
import '../styles/Inventory.css';

export const Inventory = () => {
  const [inventory, setInventory] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [adjustmentId, setAdjustmentId] = React.useState(null);
  const [adjustmentValue, setAdjustmentValue] = React.useState('');

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const response = await productService.getAll(0, 1000);
      setInventory(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchInventory();
  }, []);

  const handleAdjustStock = async (productId) => {
    if (!adjustmentValue || adjustmentId !== productId) return;

    try {
      await inventoryService.update(productId, {
        adjustment: parseInt(adjustmentValue),
        reason: 'Manual adjustment via UI',
      });
      setAdjustmentValue('');
      setAdjustmentId(null);
      await fetchInventory();
    } catch (err) {
      alert(`Error: ${err.response?.data?.detail || err.message}`);
    }
  };

  const columns = [
    { key: 'id', label: 'Product ID' },
    { key: 'sku', label: 'SKU' },
    { key: 'name', label: 'Product Name' },
    { key: 'price', label: 'Price', render: (row) => `$${row.price.toFixed(2)}` },
    { key: 'quantity_in_stock', label: 'Current Stock' },
  ];

  return (
    <div>
      <Navigation currentPage="inventory" />
      <div className="inventory-container">
        <h1>Inventory Management</h1>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Product ID</th>
                    <th>SKU</th>
                    <th>Product Name</th>
                    <th>Price</th>
                    <th>Current Stock</th>
                    <th>Adjust Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.sku}</td>
                      <td>{item.name}</td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>{item.quantity_in_stock}</td>
                      <td>
                        <div className="adjustment-control">
                          <input
                            type="number"
                            placeholder="Adjustment"
                            value={adjustmentId === item.id ? adjustmentValue : ''}
                            onChange={(e) => {
                              setAdjustmentId(item.id);
                              setAdjustmentValue(e.target.value);
                            }}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleAdjustStock(item.id);
                              }
                            }}
                          />
                          <button
                            onClick={() => handleAdjustStock(item.id)}
                            className="adjust-btn"
                          >
                            Update
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
