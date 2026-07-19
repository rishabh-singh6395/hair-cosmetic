import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import api from '../../services/api';
import { Loader2, AlertTriangle, ShoppingBag, Users, Layers, DollarSign } from 'lucide-react';

const mockTrendData = [
  { name: 'Jan', revenue: 4000, orders: 24 },
  { name: 'Feb', revenue: 3000, orders: 18 },
  { name: 'Mar', revenue: 5000, orders: 32 },
  { name: 'Apr', revenue: 4500, orders: 28 },
  { name: 'May', revenue: 6000, orders: 42 },
  { name: 'Jun', revenue: 5500, orders: 38 },
];

export const AdminOverview: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/dashboard/stats');
        if (data.success) {
          setStats(data.stats);
        }
      } catch (error) {
        console.error('Failed to fetch dashboard stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-3 text-xs font-mono tracking-widest text-secondary uppercase">Retrieving Analytics...</span>
      </div>
    );
  }

  // Fallback default values
  const totalRevenue = stats?.totalRevenue ?? 0;
  const totalOrders = stats?.totalOrders ?? 0;
  const totalUsers = stats?.totalUsers ?? 0;
  const totalProducts = stats?.totalProducts ?? 0;
  const lowStock = stats?.lowStockProducts ?? [];
  const recentOrders = stats?.recentOrders ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      {/* 1. Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-surface-container p-6 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-[10px] font-bold tracking-super text-secondary uppercase mb-2">Total Revenue</h3>
              <p className="text-3xl font-serif text-primary">${totalRevenue.toFixed(2)}</p>
            </div>
            <DollarSign className="w-5 h-5 text-secondary/30" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary" />
        </div>

        <div className="bg-white border border-surface-container p-6 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-[10px] font-bold tracking-super text-secondary uppercase mb-2">Total Orders</h3>
              <p className="text-3xl font-serif text-primary">{totalOrders}</p>
            </div>
            <ShoppingBag className="w-5 h-5 text-secondary/30" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary" />
        </div>

        <div className="bg-white border border-surface-container p-6 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-[10px] font-bold tracking-super text-secondary uppercase mb-2">Active Users</h3>
              <p className="text-3xl font-serif text-primary">{totalUsers}</p>
            </div>
            <Users className="w-5 h-5 text-secondary/30" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary" />
        </div>

        <div className="bg-white border border-surface-container p-6 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-[10px] font-bold tracking-super text-secondary uppercase mb-2">Total Products</h3>
              <p className="text-3xl font-serif text-primary">{totalProducts}</p>
            </div>
            <Layers className="w-5 h-5 text-secondary/30" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary" />
        </div>
      </div>

      {/* 2. Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-surface-container p-6">
          <h3 className="text-[10px] font-bold tracking-super text-secondary uppercase mb-6">Revenue Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#a0a0a0" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#a0a0a0" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '0', fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#1c1c1c" strokeWidth={2} dot={{ r: 4, fill: '#1c1c1c' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-surface-container p-6">
          <h3 className="text-[10px] font-bold tracking-super text-secondary uppercase mb-6">Orders by Month</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#a0a0a0" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#a0a0a0" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '0', fontSize: '12px' }}
                />
                <Bar dataKey="orders" fill="#e5e0d8" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 3. Recent Orders & Low Stock split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders Listing */}
        <div className="bg-white border border-surface-container p-6 flex flex-col">
          <h3 className="text-[10px] font-bold tracking-super text-secondary uppercase mb-4">Recent Orders</h3>
          {recentOrders.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-8 border border-dashed border-editorial text-secondary text-xs">
              NO RECENT ORDERS RECEIVED
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-editorial text-[9px] font-bold tracking-editorial text-secondary uppercase">
                    <th className="py-2">User</th>
                    <th className="py-2">Total</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-editorial">
                  {recentOrders.map((order: any) => (
                    <tr key={order._id} className="text-[11px] font-mono">
                      <td className="py-3 text-primary truncate max-w-[120px]">
                        {order.user?.name || 'Guest'}
                      </td>
                      <td className="py-3 text-secondary font-bold">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="py-3">
                        <span className={`inline-block px-2 py-0.5 text-[8px] font-bold tracking-widest uppercase ${
                          order.orderStatus === 'Delivered' ? 'bg-emerald-50 text-emerald-700' :
                          order.orderStatus === 'Shipped' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {order.orderStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white border border-surface-container p-6 flex flex-col">
          <div className="flex items-center space-x-2 mb-4">
            <h3 className="text-[10px] font-bold tracking-super text-secondary uppercase">Low Stock Alerts</h3>
            {lowStock.length > 0 && (
              <span className="bg-red-50 text-red-650 px-1.5 py-0.5 text-[8px] font-bold tracking-wide rounded-full">
                {lowStock.length}
              </span>
            )}
          </div>
          {lowStock.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-8 border border-dashed border-editorial text-emerald-700 text-xs">
              ALL PRODUCTS IN ADEQUATE STOCK
            </div>
          ) : (
            <div className="space-y-4 overflow-y-auto max-h-[240px]">
              {lowStock.map((prod: any) => (
                <div key={prod._id} className="flex items-center justify-between p-3 border border-editorial bg-surface/30">
                  <div className="flex items-center space-x-3">
                    {prod.primaryImage && (
                      <img src={prod.primaryImage} alt="" className="w-8 h-10 object-cover bg-surface-dim" />
                    )}
                    <div>
                      <h4 className="text-[11px] font-bold text-primary truncate uppercase max-w-[150px]">{prod.name}</h4>
                      <p className="text-[9px] font-mono text-secondary">${prod.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-red-650 font-bold bg-red-50/50 px-3 py-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>QTY: {prod.stock}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
