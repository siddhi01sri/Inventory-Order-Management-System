import React from 'react';
import { Navigation } from '../components/Navigation';
import { productService, customerService, orderService } from '../services/api';
import '../styles/Dashboard.css';

export const Dashboard = () => {
  const [stats, setStats] = React.useState({
    totalProducts: 0,
    totalCustomers: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, customers, orders] = await Promise.all([
          productService.getAll(0, 1000),
          customerService.getAll(0, 1000),
          orderService.getAll(0, 1000),
        ]);

        const totalRevenue = orders.data.reduce((sum, order) => sum + order.total_amount, 0);

        setStats({
          totalProducts: products.data.length,
          totalCustomers: customers.data.length,
          totalOrders: orders.data.length,
          totalRevenue: totalRevenue.toFixed(2),
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <Navigation currentPage="dashboard" />
      <div className="dashboard-container">
        <h1>Dashboard</h1>
        {error && <div className="error-message">{error}</div>}
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Products</h3>
              <p className="stat-number">{stats.totalProducts}</p>
            </div>
            <div className="stat-card">
              <h3>Total Customers</h3>
              <p className="stat-number">{stats.totalCustomers}</p>
            </div>
            <div className="stat-card">
              <h3>Total Orders</h3>
              <p className="stat-number">{stats.totalOrders}</p>
            </div>
            <div className="stat-card">
              <h3>Total Revenue</h3>
              <p className="stat-number">${stats.totalRevenue}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
