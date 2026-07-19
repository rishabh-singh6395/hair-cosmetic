import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown, ChevronDown, Check, X, LayoutGrid } from 'lucide-react';
import { Product, ScreenState } from '../types';
import { products } from '../data';
import { ProductCard } from './ProductCard';

interface CollectionGridProps {

  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const CollectionGrid: React.FC<CollectionGridProps> = ({

  onSelectProduct,
  onAddToCart
}) => {
  // Collection only handles shampoo category as requested
  const shampoosOnly = useMemo(() => {
    return products.filter((p) => p.category === 'shampoo');
  }, []);

  const [activeConcern, setActiveConcern] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState<string>('default');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);

  // Concern Options
  const concerns = [
    { label: 'ALL CONCERNS', value: 'All' },
    { label: 'DRY & DEHYDRATED', value: 'Hydrate' },
    { label: 'FINE & LIMP', value: 'Volume' },
    { label: 'HEAT DAMAGED', value: 'Repair' },
    { label: 'OIL CONTROL & SCALP', value: 'Detoxifying' },
    { label: 'COLOR PRESERVATION', value: 'Color' }
  ];

  // Sorting Options
  const sortOptions = [
    { label: 'DEFAULT SORTING', value: 'default' },
    { label: 'PRICE: LOW TO HIGH', value: 'price-asc' },
    { label: 'PRICE: HIGH TO LOW', value: 'price-desc' },
    { label: 'BEST SELLING', value: 'best-seller' }
  ];

  // Apply filtering and sorting
  const filteredProducts = useMemo(() => {
    let result = [...shampoosOnly];

    // Filter by concern
    if (activeConcern !== 'All') {
      result = result.filter(
        (p) =>
          p.subCategory.toLowerCase().includes(activeConcern.toLowerCase()) ||
          p.name.toLowerCase().includes(activeConcern.toLowerCase()) ||
          p.description.toLowerCase().includes(activeConcern.toLowerCase())
      );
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
  }, [shampoosOnly, activeConcern, sortBy]);

  const currentSortLabel = sortOptions.find((o) => o.value === sortBy)?.label || 'DEFAULT SORTING';
  const currentConcernLabel = concerns.find((o) => o.value === activeConcern)?.label || 'ALL CONCERNS';

  return (
    <div id="collection-view-container" className="pt-[76px] bg-surface min-h-screen">
      
      {/* Editorial Category Header */}
      <section className="bg-surface py-20 md:py-28 border-b border-editorial">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
          {/* Breadcrumbs */}
          <nav className="text-[9px] font-bold tracking-super text-secondary flex items-center justify-center space-x-2">
            <button onClick={() => navigate('/')} className="hover:text-primary cursor-pointer uppercase">HOME</button>
            <span>/</span>
            <span className="text-primary uppercase">SHAMPOO FORMULARIES</span>
          </nav>
          
          <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight text-primary">
            The Shampoo <span className="italic">Collection</span>
          </h1>
          
          <p className="text-xs md:text-sm font-light text-on-surface-variant max-w-xl mx-auto leading-relaxed font-serif">
            Fourteen clinically advanced surfactant combinations. Balanced at pH 5.5 to eliminate product residues while safeguarding natural lipid integrity.
          </p>
        </div>
      </section>

      {/* Control Panel: Filters & Sorting */}
      <section className="border-b border-editorial py-4 bg-surface-bright/90 backdrop-blur-md sticky top-[53px] z-30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 text-[10px]">
          
          {/* Left: Filters and Count Info */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Filter Toggle */}
            <div className="relative">
              <button
                id="filter-dropdown-btn"
                onClick={() => {
                  setIsFilterDropdownOpen(!isFilterDropdownOpen);
                  setIsSortDropdownOpen(false);
                }}
                className="border border-editorial hover:border-editorial-strong px-5 py-3 font-bold tracking-editorial text-primary flex items-center space-x-2 bg-surface cursor-pointer rounded-none"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>CONCERN: {currentConcernLabel}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isFilterDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isFilterDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-64 bg-surface-bright border border-editorial shadow-xl z-40 rounded-none overflow-hidden"
                  >
                    <div className="p-2 space-y-1">
                      {concerns.map((option) => (
                        <button
                          key={option.value}
                          id={`filter-opt-${option.value.toLowerCase()}`}
                          onClick={() => {
                            setActiveConcern(option.value);
                            setIsFilterDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2.5 text-[9px] font-bold tracking-editorial flex items-center justify-between hover:bg-surface transition-colors cursor-pointer ${
                            activeConcern === option.value ? 'bg-surface text-primary' : 'text-on-surface-variant/70'
                          }`}
                        >
                          <span>{option.label}</span>
                          {activeConcern === option.value && <Check className="w-3.5 h-3.5 text-primary" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Total Count */}
            <span className="text-on-surface-variant/80 font-bold tracking-editorial text-[9px]">
              SHOWING {filteredProducts.length} OF {shampoosOnly.length} FORMULAS
            </span>
          </div>

          {/* Right: Sorting selection */}
          <div className="flex items-center space-x-3 self-end sm:self-auto">
            <div className="relative">
              <button
                id="sort-dropdown-btn"
                onClick={() => {
                  setIsSortDropdownOpen(!isSortDropdownOpen);
                  setIsFilterDropdownOpen(false);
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
                          id={`sort-opt-${option.value}`}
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

      {/* Main Grid Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 md:px-12">
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center space-y-6">
            <p className="font-serif text-xl italic text-on-surface-variant">No formulations match your filter</p>
            <p className="text-[10px] font-bold tracking-super text-secondary uppercase">Try selecting a different concern to explore our shampoos.</p>
            <button
              onClick={() => setActiveConcern('All')}
              className="bg-primary text-surface hover:bg-on-surface-variant px-8 py-3 text-[10px] font-bold tracking-super cursor-pointer transition-colors"
            >
              RESET FILTERS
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

    </div>
  );
};
