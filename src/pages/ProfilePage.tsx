import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Package, User, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 min-h-[70vh]">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-surface p-6 border border-surface-container">
            <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-serif italic mb-4">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-sm font-bold tracking-widest uppercase text-primary truncate">
              {user.name}
            </h2>
            <p className="text-[10px] text-secondary font-mono tracking-super truncate mt-1">
              {user.email}
            </p>

            <nav className="mt-8 flex flex-col space-y-2 text-[10px] font-bold tracking-super text-primary">
              <button className="flex items-center space-x-3 w-full text-left p-3 bg-surface-dim/30 border border-surface-container cursor-pointer hover:border-primary transition-colors">
                <Package className="w-4 h-4" />
                <span>ORDER HISTORY</span>
              </button>
              <button className="flex items-center space-x-3 w-full text-left p-3 hover:bg-surface-dim/30 border border-transparent hover:border-surface-container cursor-pointer transition-colors">
                <User className="w-4 h-4" />
                <span>ACCOUNT DETAILS</span>
              </button>
              {user.role === 'admin' && (
                <Link to="/admin" className="flex items-center space-x-3 w-full text-left p-3 hover:bg-surface-dim/30 border border-transparent hover:border-surface-container cursor-pointer transition-colors">
                  <Settings className="w-4 h-4" />
                  <span>ADMIN DASHBOARD</span>
                </Link>
              )}
              <button onClick={handleLogout} className="flex items-center space-x-3 w-full text-left p-3 hover:bg-surface-dim/30 border border-transparent hover:border-surface-container cursor-pointer transition-colors text-red-500 mt-4">
                <LogOut className="w-4 h-4" />
                <span>LOG OUT</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-surface-container p-8 h-full min-h-[400px]"
          >
            <h3 className="text-xl font-serif italic tracking-widest text-primary mb-6 uppercase border-b border-surface-container pb-4">
              Order History
            </h3>
            
            <div className="text-center py-20 text-secondary">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p className="text-[10px] font-mono tracking-widest uppercase">
                You haven't placed any orders yet.
              </p>
              <Link to="/collection" className="mt-6 inline-block bg-primary text-white px-8 py-3 text-[10px] font-bold tracking-super uppercase hover:bg-primary/90 transition-colors">
                Explore Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
