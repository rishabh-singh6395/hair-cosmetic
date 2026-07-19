import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Loader2, CheckCircle, Clock } from 'lucide-react';

interface Order {
  _id: string;
  user: { name: string; email: string };
  totalPrice: number;
  isPaid: boolean;
  paidAt?: string;
  isDelivered: boolean;
  deliveredAt?: string;
  createdAt: string;
}

export const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders');
      setOrders(data);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const markAsDelivered = async (id: string) => {
    try {
      const { data } = await api.put(`/orders/${id}/deliver`);
      setOrders(orders.map(o => o._id === id ? data : o));
      toast.success('Order marked as delivered');
    } catch (error) {
      toast.error('Failed to update order');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-serif font-bold italic tracking-widest text-primary uppercase">Orders</h2>
          <p className="text-[10px] text-secondary tracking-widest mt-1 uppercase">Track fulfillment status</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="bg-white border border-surface-container overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-surface-dim/30 border-b border-surface-container">
                <tr>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">ID / Date</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Customer</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Total</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Payment</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Delivery</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-surface-dim/10 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-xs font-bold text-primary">{order._id.substring(0, 8)}...</div>
                      <div className="text-[10px] font-mono text-secondary mt-1">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs font-bold text-primary">{order.user?.name || 'Deleted User'}</div>
                      <div className="text-[10px] font-mono text-secondary mt-1">{order.user?.email || ''}</div>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono font-bold text-primary">${order.totalPrice.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      {order.isPaid ? (
                        <span className="inline-flex items-center space-x-1 text-green-600 bg-green-50 px-2 py-1 text-[9px] font-bold uppercase">
                          <CheckCircle className="w-3 h-3" />
                          <span>Paid</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 text-yellow-600 bg-yellow-50 px-2 py-1 text-[9px] font-bold uppercase">
                          <Clock className="w-3 h-3" />
                          <span>Pending</span>
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {order.isDelivered ? (
                        <span className="inline-flex items-center space-x-1 text-green-600 bg-green-50 px-2 py-1 text-[9px] font-bold uppercase">
                          <CheckCircle className="w-3 h-3" />
                          <span>Delivered</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 text-red-600 bg-red-50 px-2 py-1 text-[9px] font-bold uppercase">
                          <Clock className="w-3 h-3" />
                          <span>Not Delivered</span>
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {!order.isDelivered && (
                        <button 
                          onClick={() => markAsDelivered(order._id)}
                          className="bg-primary text-white text-[9px] font-bold tracking-super uppercase px-4 py-2 hover:bg-primary/90 transition-colors"
                        >
                          Mark Delivered
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </motion.div>
  );
};
