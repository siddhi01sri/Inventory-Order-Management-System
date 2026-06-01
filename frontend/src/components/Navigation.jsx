import React from 'react';
import '../styles/Navigation.css';
import { Link } from 'react-router-dom';

export const Navigation = ({ currentPage }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📦 Inventory System
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className={currentPage === 'dashboard' ? 'active' : ''}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/products" className={currentPage === 'products' ? 'active' : ''}>
              Products
            </Link>
          </li>
          <li>
            <Link to="/customers" className={currentPage === 'customers' ? 'active' : ''}>
              Customers
            </Link>
          </li>
          <li>
            <Link to="/orders" className={currentPage === 'orders' ? 'active' : ''}>
              Orders
            </Link>
          </li>
          <li>
            <Link to="/inventory" className={currentPage === 'inventory' ? 'active' : ''}>
              Inventory
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
