import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Loader2, Mail, Lock } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const user = await login({ email, password });
    setIsLoading(false);
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-surface px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white p-8 md:p-12 border border-surface-container shadow-xl rounded-none"
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold italic tracking-widest text-primary uppercase">
            Welcome Back
          </h2>
          <p className="mt-3 text-xs font-mono tracking-super text-secondary uppercase">
            Sign in to access your Luminous account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-bold tracking-super text-primary mb-2 uppercase">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/50" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-surface-dim/30 border border-surface-container focus:border-primary focus:outline-none text-sm transition-colors text-primary"
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-[10px] font-bold tracking-super text-primary uppercase">
                Password
              </label>
              <Link to="/forgot-password" className="text-[9px] text-secondary hover:text-primary transition-colors tracking-widest uppercase">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/50" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-surface-dim/30 border border-surface-container focus:border-primary focus:outline-none text-sm transition-colors text-primary"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white py-4 text-[10px] font-bold tracking-super uppercase hover:bg-primary/90 transition-colors flex items-center justify-center"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Sign In'}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-surface-container text-center">
          <p className="text-xs text-secondary font-mono tracking-widest">
            DON'T HAVE AN ACCOUNT?{' '}
            <Link 
              to="/register" 
              className="text-primary font-bold hover:underline transition-all"
            >
              CREATE ONE
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
