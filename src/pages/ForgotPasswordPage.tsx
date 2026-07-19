import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, ArrowLeft, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Placeholder logic since email isn't configured
    setTimeout(() => {
      setIsLoading(false);
      toast.success('If that account exists, an email has been sent to reset your password.');
    }, 1000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-surface px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white p-8 md:p-12 border border-surface-container shadow-xl rounded-none"
      >
        <div className="mb-8">
          <Link to="/login" className="inline-flex items-center text-xs text-secondary hover:text-primary transition-colors tracking-widest uppercase">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Login
          </Link>
        </div>

        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold italic tracking-widest text-primary uppercase">
            Reset Password
          </h2>
          <p className="mt-3 text-xs font-mono tracking-super text-secondary uppercase">
            Enter your email to receive recovery instructions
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
                placeholder="Enter registered email"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white py-4 text-[10px] font-bold tracking-super uppercase hover:bg-primary/90 transition-colors flex items-center justify-center"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Reset Link'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};
