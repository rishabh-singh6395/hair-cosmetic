import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Loader2, Mail, Lock, User } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const registeredUser = await register({ name, email, password });
    setIsLoading(false);
    if (registeredUser) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-surface px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white p-8 md:p-12 border border-surface-container shadow-xl rounded-none relative overflow-hidden"
      >
        <div className="text-center mb-10 relative z-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold italic tracking-widest text-primary uppercase">
            Join Luminous
          </h2>
          <p className="mt-3 text-xs font-mono tracking-super text-secondary uppercase">
            Create your account
          </p>
        </div>

        <form 
          onSubmit={handleRegisterSubmit} 
          className="space-y-6 relative z-10"
        >
          <div>
            <label className="block text-[10px] font-bold tracking-super text-primary mb-2 uppercase">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/50" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-surface-dim/30 border border-surface-container focus:border-primary focus:outline-none text-sm transition-colors text-primary"
                placeholder="Enter your full name"
              />
            </div>
          </div>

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
            <label className="block text-[10px] font-bold tracking-super text-primary mb-2 uppercase">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/50" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full pl-10 pr-4 py-3 bg-surface-dim/30 border border-surface-container focus:border-primary focus:outline-none text-sm transition-colors text-primary"
                placeholder="Create a password (min 6 chars)"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white py-4 text-[10px] font-bold tracking-super uppercase hover:bg-primary/90 transition-colors flex items-center justify-center cursor-pointer"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-surface-container text-center relative z-10">
          <p className="text-xs text-secondary font-mono tracking-widest">
            ALREADY HAVE AN ACCOUNT?{' '}
            <Link 
              to="/login" 
              className="text-primary font-bold hover:underline transition-all"
            >
              SIGN IN
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
