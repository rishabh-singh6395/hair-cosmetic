import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown, ChevronDown, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { Product, ScreenState } from '../types';
import { products, hairTypes } from '../data';
import { ProductCard } from './ProductCard';

interface HairTypeCollectionProps {
  hairType: 'straight' | 'wavy' | 'curly' | 'coil';
  setHairType: (type: 'straight' | 'wavy' | 'curly' | 'coil') => void;

  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const HairTypeCollection: React.FC<HairTypeCollectionProps> = ({
  hairType,
  setHairType,

  onSelectProduct,
  onAddToCart
}) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('default');
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);

  // Retrieve current hair type information
  const currentHairTypeInfo = useMemo(() => {
    return hairTypes.find((t) => t.id === hairType) || hairTypes[0];
  }, [hairType]);

  // Filter products belonging to this hair type
  const productsForHairType = useMemo(() => {
    return products.filter((p) => p.hairTypes.includes(hairType));
  }, [hairType]);

  // Sub-categories / product types options for this hair type
  const categories = [
    { label: 'ALL PRODUCTS', value: 'All' },
    { label: 'SHAMPOOS', value: 'shampoo' },
    { label: 'CONDITIONERS', value: 'conditioner' },
    { label: 'HAIR OILS', value: 'hair-oil' },
    { label: 'TREATMENTS', value: 'treatments' }
  ];

  // Sorting Options
  const sortOptions = [
    { label: 'DEFAULT SORTING', value: 'default' },
    { label: 'PRICE: LOW TO HIGH', value: 'price-asc' },
    { label: 'PRICE: HIGH TO LOW', value: 'price-desc' },
    { label: 'BEST SELLING', value: 'best-seller' }
  ];

  // Apply sub-filtering and sorting
  const filteredProducts = useMemo(() => {
    let result = [...productsForHairType];

    // Filter by product category (shampoo, conditioner, oil, etc)
    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'best-seller') {
      result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }

    return result;
  }, [productsForHairType, activeCategory, sortBy]);

  const currentSortLabel = sortOptions.find((o) => o.value === sortBy)?.label || 'DEFAULT SORTING';
  const currentCategoryLabel = categories.find((o) => o.value === activeCategory)?.label || 'ALL PRODUCTS';

  return (
    <div id="hair-type-collection-container" className="pt-[76px] bg-surface min-h-screen">
      
      {/* 1. Luxurious Banner Header */}
      <section className="bg-surface border-b border-editorial overflow-hidden relative py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* Navigation Back Link & Breadcrumbs */}
              <div className="flex flex-wrap items-center gap-2 text-[9px] font-bold tracking-super text-secondary uppercase">
                <button 
                  onClick={() => navigate('/')} 
                  className="hover:text-primary transition-colors cursor-pointer flex items-center gap-1"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>HOME</span>
                </button>
                <span>/</span>
                <span className="opacity-50">HAIR TYPE</span>
                <span>/</span>
                <span className="text-primary">{currentHairTypeInfo.name}</span>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-bold tracking-super text-secondary uppercase block">
                  CAPILLARY FORMULARY CATEGORY
                </span>
                <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-primary">
                  The <span className="italic font-normal">{currentHairTypeInfo.name}</span> Ritual
                </h1>
              </div>

              <p className="text-sm md:text-base font-light text-on-surface-variant max-w-xl leading-relaxed font-serif">
                {currentHairTypeInfo.description} Curated in our London Laboratories to preserve your hair's custom structural requirements and elevate natural luminescence.
              </p>

              {/* Quick toggle hair types at the top */}
              <div className="pt-4 border-t border-editorial flex flex-wrap gap-2">
                <span className="text-[9px] font-bold tracking-editorial text-secondary uppercase self-center mr-2">
                  SWITCH RITUAL:
                </span>
                {(['straight', 'wavy', 'curly', 'coil'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setHairType(type);
                      setActiveCategory('All');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`px-4 py-2 text-[9px] font-bold tracking-super uppercase transition-all duration-300 rounded-none border ${
                      hairType === type
                        ? 'bg-primary text-surface border-primary'
                        : 'border-editorial text-secondary hover:text-primary hover:border-editorial-strong bg-surface'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Editorial Graphic Column */}
            <div className="lg:col-span-5 h-[280px] lg:h-[350px] bg-surface-dim border border-editorial relative overflow-hidden group">
              <img
                src={currentHairTypeInfo.image}
                alt={`${currentHairTypeInfo.name} Hair Model close-up`}
                className="w-full h-full object-cover object-center filter brightness-[0.93] contrast-[1.02] transition-transform duration-1000 group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-[9px] font-bold tracking-super bg-primary/45 backdrop-blur-xs px-3 py-1.5 uppercase">
                Luminous {currentHairTypeInfo.name}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Sticky Control Panel (Filter categories & Sort) */}
      <section className="border-b border-editorial py-4 bg-surface-bright/95 backdrop-blur-md sticky top-[53px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 text-[10px]">
          
          {/* Left: Product Category Selector */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative">
              <button
                id="hairtype-category-dropdown-btn"
                onClick={() => {
                  setIsCategoryDropdownOpen(!isCategoryDropdownOpen);
                  setIsSortDropdownOpen(false);
                }}
                className="border border-editorial hover:border-editorial-strong px-5 py-3 font-bold tracking-editorial text-primary flex items-center space-x-2 bg-surface cursor-pointer rounded-none"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>FORMULATION TYPE: {currentCategoryLabel}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isCategoryDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-64 bg-surface-bright border border-editorial shadow-xl z-40 rounded-none overflow-hidden"
                  >
                    <div className="p-2 space-y-1">
                      {categories.map((option) => (
                        <button
                          key={option.value}
                          id={`hairtype-category-opt-${option.value.toLowerCase()}`}
                          onClick={() => {
                            setActiveCategory(option.value);
                            setIsCategoryDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2.5 text-[9px] font-bold tracking-editorial flex items-center justify-between hover:bg-surface transition-colors cursor-pointer ${
                            activeCategory === option.value ? 'bg-surface text-primary' : 'text-on-surface-variant/70'
                          }`}
                        >
                          <span>{option.label}</span>
                          {activeCategory === option.value && <Check className="w-3.5 h-3.5 text-primary" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Total Count */}
            <span className="text-on-surface-variant/80 font-bold tracking-editorial text-[9px] uppercase">
              SHOWING {filteredProducts.length} OF {productsForHairType.length} RECOMENDED RITUALS
            </span>
          </div>

          {/* Right: Sorting selection */}
          <div className="flex items-center space-x-3 self-end sm:self-auto">
            <div className="relative">
              <button
                id="hairtype-sort-dropdown-btn"
                onClick={() => {
                  setIsSortDropdownOpen(!isSortDropdownOpen);
                  setIsCategoryDropdownOpen(false);
                }}
                className="border border-editorial hover:border-editorial-strong px-5 py-3 font-bold tracking-editorial text-primary flex items-center space-x-2 bg-surface cursor-pointer rounded-none"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>SORT BY: {currentSortLabel}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isSortDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isSortDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-56 bg-surface-bright border border-editorial shadow-xl z-40 rounded-none overflow-hidden"
                  >
                    <div className="p-2 space-y-1">
                      {sortOptions.map((option) => (
                        <button
                          key={option.value}
                          id={`hairtype-sort-opt-${option.value}`}
                          onClick={() => {
                            setSortBy(option.value);
                            setIsSortDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2.5 text-[9px] font-bold tracking-editorial flex items-center justify-between hover:bg-surface transition-colors cursor-pointer ${
                            sortBy === option.value ? 'bg-surface text-primary' : 'text-on-surface-variant/70'
                          }`}
                        >
                          <span>{option.label}</span>
                          {sortBy === option.value && <Check className="w-3.5 h-3.5 text-primary" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Product Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 md:px-12">
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center space-y-6">
            <p className="font-serif text-xl italic text-on-surface-variant">No formulations match this category</p>
            <p className="text-[10px] font-bold tracking-super text-secondary uppercase">Try resetting formulation filters to explore this hair type.</p>
            <button
              onClick={() => setActiveCategory('All')}
              className="bg-primary text-surface hover:bg-on-surface-variant px-8 py-3 text-[10px] font-bold tracking-super cursor-pointer transition-colors"
            >
              RESET FILTER
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductCard
                    product={product}
                    onSelect={onSelectProduct}
                    onAddToCart={onAddToCart}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* 4. Cross-selling Routine Banner */}
      <section className="bg-surface border-t border-editorial py-20">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <span className="text-[10px] font-bold tracking-super text-secondary uppercase block">
            THE EDITORIAL DISCIPLINE
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-light leading-snug">
            Caring for <span className="italic">{currentHairTypeInfo.name}</span> requires botanical precision and consistent dedication.
          </h2>
          <p className="text-xs md:text-sm font-light text-on-surface-variant leading-relaxed max-w-xl mx-auto font-serif">
            Our clinical hair diagnostics suggest washing with our pH 5.5 balanced shampoos, followed by deep lipid enrichment, and finishing with active cuticle sealing serums to prevent moisture evaporation and protect from environmental stressors.
          </p>
          <div className="w-12 h-[1px] bg-primary/25 mx-auto" />
          <button
            onClick={() => navigate('/')}
            className="text-[10px] font-bold tracking-super text-primary inline-flex items-center space-x-2 border-b border-primary pb-1 uppercase cursor-pointer"
          >
            <span>RETURN TO THE JOURNAL</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </section>

    </div>
  );
};
