import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginCredentials, RegisterCredentials } from '../types';
import api from '../services/api';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<User | null>;
  register: (credentials: RegisterCredentials) => Promise<User | null>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check if user is logged in via API/Cookie on mount
    const checkUser = async () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      try {
        const { data } = await api.get('/auth/me');
        if (data.success && data.user) {
          setUser(data.user);
          localStorage.setItem('user', JSON.stringify(data.user));
        }
      } catch (error) {
        // Clear user local state if unauthorized or cookie expired
        setUser(null);
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  const login = async (credentials: LoginCredentials): Promise<User | null> => {
    try {
      const { data } = await api.post('/auth/login', credentials);
      setUser(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      toast.success('Successfully logged in!');
      return data.user;
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed');
      return null;
    }
  };

  const register = async (credentials: RegisterCredentials): Promise<User | null> => {
    try {
      const { data } = await api.post('/auth/register', credentials);
      setUser(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      toast.success('Registration successful. Welcome!');
      return data.user;
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed');
      return null;
    }
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
      setUser(null);
      localStorage.removeItem('user');
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
