import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, PackageSearch, Users, ShoppingBag, Settings, LogOut } from 'lucide-react';
import { AdminOverview } from './admin/AdminOverview';
import { AdminProducts } from './admin/AdminProducts';
import { AdminUsers } from './admin/AdminUsers';
import { AdminOrders } from './admin/AdminOrders';

export const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user || user.role !== 'admin') {
    navigate('/');
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Overview', path: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Products', path: '/admin/products', icon: <PackageSearch className="w-5 h-5" /> },
    { name: 'Orders', path: '/admin/orders', icon: <ShoppingBag className="w-5 h-5" /> },
    { name: 'Users', path: '/admin/users', icon: <Users className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-surface-dim/20 flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-surface-container flex-shrink-0 flex flex-col min-h-[100vh]">
        <div className="p-6 border-b border-surface-container">
          <h2 className="text-xl font-serif font-bold italic tracking-widest text-primary uppercase">
            Admin Panel
          </h2>
          <p className="text-[10px] text-secondary tracking-widest mt-1">LUMINOUS DASHBOARD</p>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 text-[10px] font-bold tracking-super uppercase transition-colors rounded-none ${
                location.pathname === item.path
                  ? 'bg-primary text-white'
                  : 'text-secondary hover:bg-surface-dim/50 hover:text-primary'
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-surface-container">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 text-[10px] font-bold tracking-super uppercase text-red-500 hover:bg-red-50 transition-colors w-full text-left"
          >
            <LogOut className="w-5 h-5" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Admin Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/products" element={<AdminProducts />} />
            <Route path="/orders" element={<AdminOrders />} />
            <Route path="/users" element={<AdminUsers />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
};
