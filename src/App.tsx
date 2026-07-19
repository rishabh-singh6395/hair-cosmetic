import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Loader2, ArrowRight } from 'lucide-react';
import { Product, CartItem } from './types';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomeView } from './components/HomeView';
import { CollectionGrid } from './components/CollectionGrid';
import { ProductDetail } from './components/ProductDetail';
import { HairTypeCollection } from './components/HairTypeCollection';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminDashboard } from './pages/AdminDashboard';
import { useAuth } from './context/AuthContext';
import toast from 'react-hot-toast';

import api from './services/api';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  
  const { user } = useAuth();

  // Cart items with persistent state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  // Load database cart if user is logged in
  useEffect(() => {
    const fetchCart = async () => {
      if (user) {
        try {
          const { data } = await api.get('/cart');
          if (data.success && data.cart) {
            const dbItems = data.cart.items.map((item: any) => ({
              id: item._id,
              product: {
                ...item.product,
                id: item.product._id || item.product.id
              },
              quantity: item.quantity,
              size: item.size
            }));
            setCartItems(dbItems);
          }
        } catch (error) {
          console.error('Failed to fetch cart from backend', error);
        }
      } else {
        setCartItems([]);
      }
    };
    fetchCart();
  }, [user]);

  // Handle Search Modal Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Fetch products from API
  useEffect(() => {
    const getProducts = async () => {
      try {
        const { data } = await api.get('/products');
        const rawList = data.products ? data.products : data;
        const productList = rawList.map((p: any) => ({
          ...p,
          id: p.id || p._id
        }));
        setProducts(productList);
      } catch (error) {
        console.error('Failed to load products', error);
      } finally {
        setLoadingProducts(false);
      }
    };
    getProducts();
  }, []);

  const handleAddToCart = async (product: Product, size: string, quantity = 1) => {
    if (!user) {
      toast.error('Please sign in to add products to your bag');
      navigate('/login');
      return;
    }

    try {
      const { data } = await api.post('/cart', {
        productId: product.id || product._id,
        quantity,
        size
      });
      if (data.success && data.cart) {
        const dbItems = data.cart.items.map((item: any) => ({
          id: item._id,
          product: {
            ...item.product,
            id: item.product._id || item.product.id
          },
          quantity: item.quantity,
          size: item.size
        }));
        setCartItems(dbItems);
        setIsCartOpen(true);
        toast.success(`${product.name} added to bag`);
      }
    } catch (error) {
      toast.error('Failed to add item to bag');
      console.error(error);
    }
  };

  const handleUpdateQuantity = async (itemId: string, quantity: number) => {
    if (!user) return;
    try {
      const { data } = await api.put(`/cart/${itemId}`, { quantity });
      if (data.success && data.cart) {
        const dbItems = data.cart.items.map((item: any) => ({
          id: item._id,
          product: {
            ...item.product,
            id: item.product._id || item.product.id
          },
          quantity: item.quantity,
          size: item.size
        }));
        setCartItems(dbItems);
      }
    } catch (error) {
      console.error('Failed to update quantity', error);
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    if (!user) return;
    try {
      const { data } = await api.delete(`/cart/${itemId}`);
      if (data.success && data.cart) {
        const dbItems = data.cart.items.map((item: any) => ({
          id: item._id,
          product: {
            ...item.product,
            id: item.product._id || item.product.id
          },
          quantity: item.quantity,
          size: item.size
        }));
        setCartItems(dbItems);
        toast.success('Removed from bag');
      }
    } catch (error) {
      console.error('Failed to remove item', error);
    }
  };

  const handleClearCart = async () => {
    if (!user) return;
    try {
      await api.delete('/cart');
      setCartItems([]);
    } catch (error) {
      console.error('Failed to clear cart', error);
    }
  };

  const searchedProducts = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div id="master-app-shell" className="min-h-screen bg-surface flex flex-col relative antialiased selection:bg-primary selection:text-white">
      
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main className="flex-1 mt-[80px]">
        {loadingProducts ? (
          <div className="flex h-[80vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Loading Products...</span>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomeView products={products} onAddToCart={handleAddToCart} />} />
              <Route path="/collection" element={<CollectionGrid onAddToCart={handleAddToCart} />} />
              <Route path="/hair-type/:type" element={<HairTypeCollection onAddToCart={handleAddToCart} />} />
              <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/admin/*" element={<AdminDashboard />} />
            </Routes>
          </AnimatePresence>
        )}
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <AnimatePresence>
        {isSearchOpen && (
          <div id="search-modal-backdrop" className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs cursor-pointer"
            />
            <motion.div
              id="search-modal-panel"
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white w-full max-w-2xl rounded-none shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[70vh]"
            >
              <div className="p-5 border-b border-surface-container flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <Search className="w-5 h-5 text-secondary/60" />
                  <input
                    type="text"
                    placeholder="SEARCH THE CLINICAL FORMULARIES..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-sm font-mono tracking-wider border-none focus:outline-none placeholder-secondary/40 text-primary"
                    autoFocus
                  />
                </div>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="text-secondary/50 hover:text-primary transition-colors cursor-pointer p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                {searchQuery.trim() === '' ? (
                  <div className="space-y-6 text-center py-10">
                    <p className="text-xs font-mono text-secondary tracking-widest uppercase">Popular searches</p>
                    <div className="flex flex-wrap justify-center gap-3">
                      {['REVITALIZING', 'SILKY GLOW', 'HYDRATE'].map((term) => (
                        <button
                          key={term}
                          onClick={() => setSearchQuery(term)}
                          className="bg-surface border border-surface-container hover:border-primary hover:bg-white text-[10px] font-mono tracking-widest text-secondary hover:text-primary px-4 py-2 transition-all cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : searchedProducts.length === 0 ? (
                  <div className="text-center py-12 space-y-2 text-secondary">
                    <p className="font-serif text-sm">NO RESULTS MATCH YOUR SEARCH</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {searchedProducts.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => {
                            navigate(`/product/${product.id}`);
                            setIsSearchOpen(false);
                          }}
                          className="flex items-center space-x-4 p-3 border border-surface-container hover:border-primary transition-colors cursor-pointer bg-surface/30 hover:bg-white"
                        >
                          <div className="w-12 h-15 bg-surface-container overflow-hidden flex-shrink-0 border border-surface-container">
                            <img src={product.primaryImage} alt={product.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold tracking-widest text-primary truncate uppercase">
                              {product.name}
                            </h4>
                          </div>
                          <ArrowRight className="w-4 h-4 text-secondary/40" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
