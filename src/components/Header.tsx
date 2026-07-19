import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHairTypeDropdownOpen, setIsHairTypeDropdownOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', to: '/' },
    { label: 'COLLECTION', to: '/collection' },
    { label: 'PHILOSOPHY', href: '#philosophy' },
    { label: 'JOURNAL', href: '#journal' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-45 transition-all duration-500 ${
          isScrolled
            ? 'bg-surface/95 backdrop-blur-md border-b border-editorial py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Left Navigation (Desktop) */}
          <nav className="hidden md:flex items-center space-x-10 text-[10px] font-bold tracking-editorial text-on-surface/80">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.label}
                to={link.to || '#'}
                className={`hover:text-primary transition-all cursor-pointer relative py-1 ${
                  location.pathname === link.to ? 'text-primary' : 'opacity-60 hover:opacity-100'
                }`}
              >
                {link.label}
                {location.pathname === link.to && (
                  <motion.div
                    layoutId="header-active-indicator"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}

            {/* Hover Hair Types Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsHairTypeDropdownOpen(true)}
              onMouseLeave={() => setIsHairTypeDropdownOpen(false)}
            >
              <button
                className={`hover:text-primary transition-all cursor-pointer relative py-1 flex items-center space-x-1 uppercase ${
                  location.pathname.includes('/hair-type') ? 'text-primary font-bold' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <span>HAIR TYPES</span>
                <ChevronDown className="w-2.5 h-2.5 opacity-80" />
                {location.pathname.includes('/hair-type') && (
                  <motion.div
                    layoutId="header-active-indicator"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-primary"
                  />
                )}
              </button>

              <AnimatePresence>
                {isHairTypeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-1 w-44 bg-surface border border-editorial shadow-lg z-50 py-2 rounded-none"
                  >
                    {(['straight', 'wavy', 'curly', 'coil'] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => {
                          navigate(`/hair-type/${type}`);
                          setIsHairTypeDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-surface-dim/40 text-[9px] font-bold tracking-editorial text-secondary hover:text-primary transition-colors block uppercase cursor-pointer"
                      >
                        {type} Hair
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Remaining Links */}
            {navLinks.slice(2).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-primary opacity-60 hover:opacity-100 transition-all cursor-pointer relative py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Hamburger (Mobile) */}
          <button
            className="md:hidden text-on-surface hover:text-primary transition-colors cursor-pointer p-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Center Logo */}
          <Link
            to="/"
            className="text-xl md:text-2xl font-serif font-bold italic tracking-[0.2em] text-primary cursor-pointer select-none transition-transform active:scale-98"
          >
            LUMINOUS
          </Link>

          {/* Right Icons */}
          <div className="flex items-center space-x-5 md:space-x-6 text-on-surface">
            <button
              onClick={onOpenSearch}
              className="hover:text-primary transition-colors cursor-pointer p-1 opacity-85 hover:opacity-100"
            >
              <Search className="w-4.5 h-4.5 md:w-5 md:h-5" />
            </button>
            
            <Link
              to={user ? (user.role === 'admin' ? '/admin' : '/profile') : '/login'}
              className="hidden sm:block hover:text-primary transition-colors cursor-pointer p-1 opacity-85 hover:opacity-100"
            >
              <User className="w-4.5 h-4.5 md:w-5 md:h-5" />
            </Link>

            <button
              onClick={onOpenCart}
              className="hover:text-primary transition-colors cursor-pointer p-1 relative flex items-center opacity-85 hover:opacity-100"
            >
              <ShoppingBag className="w-4.5 h-4.5 md:w-5 md:h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-primary text-surface text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-surface"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[56px] bg-surface/95 backdrop-blur-md border-b border-editorial z-40 md:hidden py-8 px-6 shadow-xl"
          >
            <nav className="flex flex-col space-y-6 text-xs font-bold tracking-editorial text-on-surface">
              {navLinks.map((link, idx) => (
                link.to ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-left py-2 border-b border-editorial hover:text-primary transition-colors ${
                      location.pathname === link.to ? 'text-primary pl-2 border-l-2 border-primary' : 'opacity-70'
                    }`}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-left py-2 border-b border-editorial hover:text-primary transition-colors opacity-70"
                  >
                    {link.label}
                  </a>
                )
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
