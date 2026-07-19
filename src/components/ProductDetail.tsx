import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, Star, Plus, Minus, Check, ArrowRight, ShieldCheck, Heart, Sparkles, Loader2 } from 'lucide-react';
import { Product } from '../types';
import api from '../services/api';

interface ProductDetailProps {
  onAddToCart: (product: Product, size: string, quantity: number) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
  onAddToCart,
}) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'application'>('benefits');
  const [addedToCart, setAddedToCart] = useState(false);
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeImage, setActiveImage] = useState('');
  const [routineProducts, setRoutineProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        const prod = data.product || data;
        
        // Ensure id property is mapped from _id if missing
        if (prod && !prod.id && prod._id) {
          prod.id = prod._id;
        }

        setProduct(prod);
        if (prod.sizes && prod.sizes.length > 0) {
          setSelectedSize(prod.sizes[0]);
        }
        setActiveImage(prod.primaryImage || '');

        // Fetch companion routine products from same category or random
        const companionship = await api.get('/products');
        const list = companionship.data.products ? companionship.data.products : companionship.data;
        const filtered = list
          .filter((p: any) => (p.id || p._id) !== id)
          .slice(0, 4)
          .map((p: any) => {
            if (!p.id && p._id) p.id = p._id;
            return p;
          });
        setRoutineProducts(filtered);
      } catch (error) {
        console.error('Failed to load product details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product]);

  // Handle Add To Cart
  const handleAdd = () => {
    if (!product) return;
    onAddToCart(product, selectedSize, quantity);
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
    }, 2500);
  };

  // Switch Main Image
  const handleImageSwitch = (img: string) => {
    setActiveImage(img);
  };

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Loading Product Details...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col h-[60vh] items-center justify-center space-y-4">
        <p className="font-serif text-lg text-primary">PRODUCT NOT FOUND</p>
        <button onClick={() => navigate('/collection')} className="bg-primary text-white px-6 py-2 text-[10px] font-bold tracking-super uppercase">
          Go To Collection
        </button>
      </div>
    );
  }

  const thumbnails = [
    product.primaryImage,
    product.secondaryImage || product.primaryImage,
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAgeqB9MGevQAkPCnG1w0YcnKrZatKfxCxGw9lJYhoRnRV2p3SD3m_SKwALTz3jzshbFtIX_N-6oZ1koQqOZn77g7lNlDNSlFKWuQJPJ_iwDbybzxVjvhV-Drw7YGdgKc5Xz1YUTusnJrCq1vjPOnSSXlFsJ277w1Bp3rq4mr04lOb1ABu4I1oJMMU6nk7ZzlIRNyyFdb_RC9GZDOuVt0kpNnrIMuR6JZ0l20PrAXLL7EJvm4zKxG4k6ytIRnRUobA46avkfqvnOew',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuALxVvVK88vRphhYCirMMkHK5M80Cgv1zsQ-QcuKXyD1x5hF2ptslMV3GXLGtPjWvgz_S2i_GeipaQ5dtSd3eUkHRWMwxZVrKzLD0xXIucPI3xu05-Yi6DcsA1blGpRRob1Pih4R2Lf9DA0h3duGYNHjVad2JYfaO42_Sszcfv5PKDWABY5x9M2odAGdQxuOHFyqCx47TQkzZbNIYM0aVMTnEkP0IRCmDyKVIQQdGaA4gjpBRxeABALPQBD3X5lYGQ3JTx0QpVmUzI'
  ].filter(Boolean);


  return (
    <div id="product-detail-container" className="pt-[76px] bg-surface min-h-screen">
      
      {/* Breadcrumb Navigation */}
      <nav className="max-w-7xl mx-auto px-6 md:px-12 py-6 text-[9px] font-bold tracking-super text-secondary flex items-center space-x-2 border-b border-editorial">
        <button onClick={() => navigate('/')} className="hover:text-primary cursor-pointer uppercase">HOME</button>
        <ChevronRight className="w-3 h-3 text-secondary/50" />
        <button onClick={() => navigate('/collection')} className="hover:text-primary cursor-pointer uppercase">SHAMPOOS</button>
        <ChevronRight className="w-3 h-3 text-secondary/50" />
        <span className="text-primary uppercase">{product.name}</span>
      </nav>

      {/* Main product presentation */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16">
          
          {/* Left Column: Image switcher */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            
            {/* Thumbnails list */}
            <div className="flex md:flex-col space-x-3 md:space-x-0 md:space-y-3 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 scrollbar-hide md:w-20 flex-shrink-0">
              {thumbnails.map((img, idx) => (
                <button
                  key={idx}
                  id={`thumbnail-${idx}`}
                  onClick={() => handleImageSwitch(img)}
                  className={`w-16 h-20 md:w-20 md:h-24 bg-surface-dim overflow-hidden flex-shrink-0 border transition-all cursor-pointer ${
                    activeImage === img ? 'border-primary scale-102' : 'border-editorial hover:border-editorial-strong'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>

            {/* Main Display Image */}
            <div className="flex-1 aspect-[3/4] bg-surface-dim border border-editorial overflow-hidden relative">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Luxury Watermark/Accents */}
              <div className="absolute top-4 right-4 pointer-events-none opacity-40">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
            </div>

          </div>

          {/* Right Column: Formulation specs & selectors */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              {/* SubCategory and Rating */}
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-editorial text-secondary uppercase bg-surface px-3 py-1.5 border border-editorial rounded-none">
                  {product.subCategory}
                </span>
                
                {/* Rating display */}
                <div className="flex items-center space-x-1.5 text-xs text-primary">
                  <div className="flex text-primary/70">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <span className="font-bold tracking-editorial text-[9px]">({product.reviewsCount || 120})</span>
                </div>
              </div>

              {/* Title & Price */}
              <div className="space-y-3">
                <h1 className="font-serif text-3xl md:text-5xl text-primary tracking-tight leading-tight uppercase font-light">
                  {product.name}
                </h1>
                
                <p className="font-bold tracking-editorial text-lg text-primary">
                  ${product.price.toFixed(2)}
                </p>
              </div>

              {/* Core summary */}
              <p className="text-[13px] text-on-surface-variant/90 font-serif leading-relaxed">
                {product.description}
              </p>

              {/* Size Selectors */}
              <div className="space-y-3 pt-2">
                <span className="text-[9px] font-bold tracking-super text-secondary block uppercase">
                  SELECT FORMULATION CAPACITY
                </span>
                <div className="flex space-x-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      id={`size-selector-${size}`}
                      onClick={() => setSelectedSize(size)}
                      className={`px-5 py-3 text-[10px] font-bold tracking-editorial cursor-pointer border rounded-none transition-all ${
                        selectedSize === size
                          ? 'bg-primary text-surface border-primary'
                          : 'border-editorial bg-surface hover:border-editorial-strong text-on-surface-variant'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector & Add to Bag */}
              <div className="flex items-center space-x-4 pt-4">
                
                {/* Qty increment */}
                <div className="flex items-center border border-editorial rounded-none overflow-hidden bg-surface h-13">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 h-full hover:bg-surface-dim text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-[10px] font-bold tracking-editorial text-primary">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 h-full hover:bg-surface-dim text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add Button */}
                <button
                  id="add-to-bag-detail-btn"
                  onClick={handleAdd}
                  disabled={addedToCart}
                  className="flex-1 bg-primary text-surface text-[10px] font-bold tracking-super h-13 hover:bg-on-surface-variant transition-all cursor-pointer flex items-center justify-center space-x-2 rounded-none border border-primary"
                >
                  {addedToCart ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>ADDED TO RITUAL BAG</span>
                    </>
                  ) : (
                    <span>ADD TO BAG — ${(product.price * quantity).toFixed(2)}</span>
                  )}
                </button>

                {/* Wishlist Heart */}
                <button
                  className={`h-13 w-13 border border-editorial flex items-center justify-center transition-colors cursor-pointer rounded-none ${
                    isWishlisted ? 'bg-red-50/50 text-red-600 border-red-200' : 'hover:border-editorial-strong text-on-surface-variant'
                  }`}
                  aria-label="Add to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

              </div>

            </div>            {/* Accordion Tabs - Technical Specs / Clinical Application */}
            <div className="border-t border-editorial pt-8 space-y-4">
              <div className="flex border-b border-editorial text-[9px] font-bold tracking-super text-secondary/70 overflow-x-auto scrollbar-hide">
                <button
                  onClick={() => setActiveTab('benefits')}
                  className={`pb-3 pr-6 transition-all relative cursor-pointer ${
                    activeTab === 'benefits' ? 'text-primary' : 'hover:text-primary opacity-60'
                  }`}
                >
                  BENEFITS
                  {activeTab === 'benefits' && (
                    <motion.div layoutId="detail-tab-line" className="absolute bottom-0 left-0 right-6 h-[1.5px] bg-primary" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-3 px-6 transition-all relative cursor-pointer ${
                    activeTab === 'ingredients' ? 'text-primary' : 'hover:text-primary opacity-60'
                  }`}
                >
                  INGREDIENTS
                  {activeTab === 'ingredients' && (
                    <motion.div layoutId="detail-tab-line" className="absolute bottom-0 left-6 right-6 h-[1.5px] bg-primary" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('application')}
                  className={`pb-3 pl-6 transition-all relative cursor-pointer ${
                    activeTab === 'application' ? 'text-primary' : 'hover:text-primary opacity-60'
                  }`}
                >
                  APPLICATION
                  {activeTab === 'application' && (
                    <motion.div layoutId="detail-tab-line" className="absolute bottom-0 left-6 right-0 h-[1.5px] bg-primary" />
                  )}
                </button>
              </div>

              <div className="min-h-36 py-2">
                <AnimatePresence mode="wait">
                  {activeTab === 'benefits' && (
                    <motion.ul
                      key="benefits"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-3 text-xs text-on-surface-variant font-serif leading-relaxed list-disc list-inside"
                    >
                      {product.benefits.map((benefit, idx) => (
                        <li key={idx} className="marker:text-primary">
                          {benefit}
                        </li>
                      ))}
                    </motion.ul>
                  )}

                  {activeTab === 'ingredients' && (
                    <motion.p
                      key="ingredients"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-[11px] text-on-surface-variant font-mono leading-relaxed tracking-wide"
                    >
                      {product.ingredients}
                    </motion.p>
                  )}

                  {activeTab === 'application' && (
                    <motion.div
                      key="application"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-xs text-on-surface-variant font-serif leading-relaxed space-y-3"
                    >
                      <p>
                        Apply a quarter-sized dose to thoroughly wet hair. Massage gently into your scalp using circular motions to activate our silk amino complex.
                      </p>
                      <p>
                        Rinse completely with tepid or cool water to seal cuticle scales and lock in maximum light reflection. Follow with Luminous Glow Conditioner.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Secure transaction reassurance */}
              <div className="bg-surface p-4 border border-editorial rounded-none flex items-center space-x-3 text-[10px] text-on-surface-variant">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-bold tracking-editorial uppercase leading-snug">
                  pH 5.5 Balanced • Sulfate-Free • Certified Organic Active Botanicals • London Clinical Lab Tested
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Complete the Routine (Companion Section) */}
      <section id="complete-routine-section" className="bg-surface py-20 border-t border-editorial">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-[10px] font-bold tracking-super text-secondary uppercase block">
              SYNERGISTIC SOLUTIONS
            </span>
            <h2 className="font-serif text-3xl text-primary font-light tracking-tight">
              Complete the Routine
            </h2>
            <div className="w-12 h-[1px] bg-primary/20 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {routineProducts.map((routineProd) => (
              <div
                key={routineProd.id}
                id={`routine-card-${routineProd.id}`}
                className="group flex flex-col bg-surface-bright border border-editorial hover:border-editorial-strong p-4 rounded-none cursor-pointer transition-all duration-300"
                onClick={() => navigate(`/product/${routineProd.id}`)}
              >
                {/* Product Image */}
                <div className="aspect-[3/4] w-full bg-surface-dim overflow-hidden relative mb-4">
                  <img
                    src={routineProd.primaryImage}
                    alt={routineProd.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                </div>

                {/* SubCategory and Name */}
                <div className="space-y-1 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-bold tracking-editorial text-secondary uppercase block mb-1">
                      {routineProd.subCategory}
                    </span>
                    <h3 className="text-xs font-bold tracking-editorial text-primary group-hover:text-secondary transition-colors uppercase">
                      {routineProd.name}
                    </h3>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-editorial mt-4 text-[10px]">
                    <span className="font-bold tracking-editorial text-secondary">${routineProd.price.toFixed(2)}</span>
                    <span className="font-bold tracking-super text-primary flex items-center space-x-1 uppercase group-hover:text-secondary">
                      <span>ADD</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
