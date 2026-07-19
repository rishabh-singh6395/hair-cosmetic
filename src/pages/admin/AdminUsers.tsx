import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Edit, Trash2, Loader2, CheckCircle, XCircle } from 'lucide-react';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  isEmailVerified: boolean;
}

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.delete(`/users/${id}`);
        setUsers(users.filter(u => u._id !== id));
        toast.success('User deleted');
      } catch (error) {
        toast.error('Failed to delete user');
      }
    }
  };

  const toggleAdminRole = async (user: User) => {
    try {
      const newRole = user.role === 'admin' ? 'user' : 'admin';
      const { data } = await api.put(`/users/${user._id}`, { role: newRole });
      setUsers(users.map(u => u._id === user._id ? data.user : u));
      toast.success(`User role updated to ${newRole}`);
    } catch (error) {
      toast.error('Failed to update user role');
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
          <h2 className="text-xl font-serif font-bold italic tracking-widest text-primary uppercase">Users</h2>
          <p className="text-[10px] text-secondary tracking-widest mt-1 uppercase">Manage accounts & permissions</p>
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
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Name</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Email</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Verified</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase">Role</th>
                  <th className="px-6 py-4 text-[9px] font-bold tracking-super text-secondary uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-surface-dim/10 transition-colors">
                    <td className="px-6 py-4 text-xs font-bold text-primary">{user.name}</td>
                    <td className="px-6 py-4 text-xs font-mono text-secondary">{user.email}</td>
                    <td className="px-6 py-4">
                      {user.isEmailVerified ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[9px] font-bold px-2 py-1 uppercase ${user.role === 'admin' ? 'bg-primary text-white' : 'bg-surface-dim text-secondary'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button 
                        onClick={() => toggleAdminRole(user)}
                        className="text-[9px] font-bold tracking-super uppercase text-secondary hover:text-primary transition-colors border border-surface-container px-2 py-1"
                      >
                        Make {user.role === 'admin' ? 'User' : 'Admin'}
                      </button>
                      <button 
                        onClick={() => handleDelete(user._id)}
                        className="text-red-500 hover:text-red-400 cursor-pointer inline-flex items-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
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
