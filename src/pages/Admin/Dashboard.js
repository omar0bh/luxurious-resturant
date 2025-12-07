import React from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AdminOverview from './components/AdminOverview';
import AdminOrders from './components/AdminOrders';
import AdminBookings from './components/AdminBookings';
import AdminMenu from './components/AdminMenu';
import AdminCustomers from './components/AdminCustomers';
import AdminTables from './components/AdminTables';
import AdminReports from './components/AdminReports';
import AdminSettings from './components/AdminSettings';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();

  if (!isAdmin) {
    return <Navigate to="/admin/login" />;
  }

  const isActive = (path) => {
    if (path === '/admin' && location.pathname === '/admin') return true;
    if (path !== '/admin' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-sidebar">
        <div className="admin-brand">
          <h2>🍽️ Luxe Admin</h2>
          <p className="admin-user">👤 {user?.name}</p>
        </div>
        
        <nav className="admin-nav">
          <Link to="/admin" className={isActive('/admin') ? 'active' : ''}>
            📊 Dashboard
          </Link>
          <Link to="/admin/orders" className={isActive('/admin/orders') ? 'active' : ''}>
            🛒 Orders
          </Link>
          <Link to="/admin/bookings" className={isActive('/admin/bookings') ? 'active' : ''}>
            📅 Reservations
          </Link>
          <Link to="/admin/menu" className={isActive('/admin/menu') ? 'active' : ''}>
            🍴 Menu
          </Link>
          <Link to="/admin/customers" className={isActive('/admin/customers') ? 'active' : ''}>
            👥 Customers
          </Link>
          <Link to="/admin/tables" className={isActive('/admin/tables') ? 'active' : ''}>
            🪑 Tables
          </Link>
          <Link to="/admin/reports" className={isActive('/admin/reports') ? 'active' : ''}>
            📈 Reports
          </Link>
          <Link to="/admin/settings" className={isActive('/admin/settings') ? 'active' : ''}>
            ⚙️ Settings
          </Link>
        </nav>

        <div className="admin-footer">
          <button onClick={logout} className="btn-logout">
            🚪 Logout
          </button>
        </div>
      </div>

      <div className="admin-content">
        <Routes>
          <Route path="/" element={<AdminOverview />} />
          <Route path="/orders" element={<AdminOrders />} />
          <Route path="/bookings" element={<AdminBookings />} />
          <Route path="/menu" element={<AdminMenu />} />
          <Route path="/customers" element={<AdminCustomers />} />
          <Route path="/tables" element={<AdminTables />} />
          <Route path="/reports" element={<AdminReports />} />
          <Route path="/settings" element={<AdminSettings />} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;
