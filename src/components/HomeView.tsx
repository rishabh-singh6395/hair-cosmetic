import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Droplet, Star } from 'lucide-react';
import { Product, ScreenState } from '../types';
import { products, categories, newArrivalsIds, hairTypes } from '../data';
import { ProductCard } from './ProductCard';

interface HomeViewProps {

  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  onSelectHairType?: (type: 'straight' | 'wavy' | 'curly' | 'coil') => void;
  products: Product[];
}

export const HomeView: React.FC<HomeViewProps> = ({

  onSelectProduct,
  onAddToCart,
  onSelectHairType,
  products: allProducts
}) => {
  const navigate = useNavigate();
  // Get products for the New Arrivals slider
  const newArrivals = allProducts.filter((p) => newArrivalsIds.includes(p.id));

  return (
    <div id="home-view-container" className="pt-[76px] bg-surface">
      
      {/* 1. Hero Section */}
      <section id="hero-section" className="relative min-h-[85vh] flex items-center bg-[#EAE8E4] overflow-hidden border-b border-editorial">
        {/* Background Image with beautiful subtle zoom */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDI9m9QcEas3p9Vt1UDL63ZIsSQy1qEFRDrXcy0OQQImUg2EbaIysSqYMTDr-82x9TOv6vcBfLT4A1EMrkreRx6lifV-FC0r5A_Lha0jX_cD3rCNL85PZowabPEsgoFTYHSBMhK6M0OK66WKtNCQUv2OCOxO8GcQbfMAJGvFhmwoVedPImoim7eshxyjmNOldmEYrSlxZcH2VnYaWyczJitOPBiKZjjlrGI3VkFjOSglwceBwq1Chcs-Et0Loh085B1d1D-a6wNqc"
            alt="Editorial high-fashion model hair close-up"
            className="w-full h-full object-cover object-center filter brightness-[0.9] contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/25" />
        </div>

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 py-20">
          <div className="max-w-2xl text-white space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <p className="text-[10px] font-bold tracking-super uppercase text-white/95">
                Edition / 042 — Clinical Laboratory
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[0.95]">
                Formulated <br />
                <span className="italic font-normal">For Luminosity</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xs md:text-sm font-light text-white/90 leading-relaxed max-w-md font-sans tracking-wide uppercase"
            >
              Professional hair care designed with raw botanical actives and silk-derived complexes to restore natural elasticity, density, and radiant glow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pt-4"
            >
              <button
                id="hero-primary-cta"
                onClick={() => navigate('/collection')}
                className="bg-white text-primary hover:bg-primary hover:text-white px-8 py-4 text-[10px] font-bold tracking-super transition-all duration-300 cursor-pointer flex items-center justify-center space-x-3 rounded-none border border-white"
              >
                <span>SHOP COLLECTION</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                id="hero-secondary-cta"
                onClick={() => {
                  const el = document.getElementById('philosophy');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border border-white/60 text-white hover:border-white px-8 py-4 text-[10px] font-bold tracking-super backdrop-blur-xs hover:bg-white/10 transition-all cursor-pointer rounded-none"
              >
                OUR MANIFESTO
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Philosophy & Introduction Block */}
      <section id="philosophy" className="bg-surface py-20 md:py-32 border-b border-editorial">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-bold tracking-super text-secondary uppercase block">
                01 / MANIFESTO
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-primary font-light leading-[1.05] tracking-tight">
                Hair wellness <br />
                <span className="italic">begins at the cellular level.</span>
              </h2>
              <div className="w-16 h-[1px] bg-primary/20" />
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-6 text-sm text-on-surface-variant font-serif leading-relaxed max-w-xl">
                <p className="text-xs leading-relaxed font-bold tracking-wide uppercase font-sans text-primary">
                  Our formulations are created in our London laboratories using cold-pressed marula oil, organic argan kernel oil, and clinically tested biomimetic silk proteins.
                </p>
                <p className="text-on-surface-variant">
                  By adjusting each product to the scalp's natural pH of 5.5, we protect the hair's lipid layers and preserve high-contrast, mirror-like light reflection. We omit silicones, parabens, and sulfates. Instead, we use gentle, plant-derived amino acids that lift pollution residues while preserving the lipid barrier, leaving hair feeling extraordinarily light and revitalized.
                </p>
              </div>
              
              {/* Feature pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-editorial">
                <div className="space-y-2">
                  <div className="text-[10px] font-bold tracking-editorial text-secondary uppercase">
                    SILK PROTEINS
                  </div>
                  <p className="text-xs text-on-surface-variant font-serif leading-relaxed">
                    Rebuilds broken peptide bonds for instant tensile strength and resilience.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-[10px] font-bold tracking-editorial text-secondary uppercase">
                    pH 5.5 STABILITY
                  </div>
                  <p className="text-xs text-on-surface-variant font-serif leading-relaxed">
                    Protects the natural scalp microbiome and locks cuticles down for ultimate shine.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-[10px] font-bold tracking-editorial text-secondary uppercase">
                    SULFATE FREE
                  </div>
                  <p className="text-xs text-on-surface-variant font-serif leading-relaxed">
                    Gently cleanses and locks in professional salon color vibrancy and depth.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. New Arrivals Carousel/Grid */}
      <section id="new-arrivals-section" className="bg-surface-dim/30 py-20 md:py-32 border-b border-editorial">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div className="space-y-3">
              <span className="text-[10px] font-bold tracking-super text-secondary uppercase block">
                02 / FEATURE SELECTION
              </span>
              <h2 className="font-serif text-4xl text-primary font-light tracking-tight leading-none">
                New Arrivals
              </h2>
            </div>
            
            <button
              id="view-all-shampoos-btn"
              onClick={() => navigate('/collection')}
              className="text-[10px] font-bold tracking-super text-primary flex items-center space-x-2 group mt-4 md:mt-0 cursor-pointer border-b border-primary pb-1 self-start md:self-auto"
            >
              <span>EXPLORE ALL FORMULAS</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Grid listing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 4. Curated Hair Type Grid Section */}
      <section id="hair-types-showcase" className="bg-surface py-20 md:py-32 border-b border-editorial">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center space-y-3 mb-20">
            <span className="text-[10px] font-bold tracking-super text-secondary uppercase block">
              03 / CHOOSE YOUR HAIR TYPE
            </span>
            <h2 className="font-serif text-4xl text-primary font-light tracking-tight">
              Curated for Your Hair Pattern
            </h2>
            <p className="text-xs font-light text-on-surface-variant font-serif italic max-w-md mx-auto mt-2">
              Every pattern requires its own clinical lipid concentration and pH balance.
            </p>
            <div className="w-12 h-[1px] bg-primary/20 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {hairTypes.map((type) => (
              <div
                key={type.id}
                id={`hairtype-card-${type.id}`}
                onClick={() => onSelectHairType?.(type.id as any)}
                className="group relative aspect-[3/4.5] bg-[#EAE8E4] overflow-hidden border border-editorial cursor-pointer"
              >
                {/* Background Image with elegant slower transition zoom */}
                <img
                  src={type.image}
                  alt={`${type.name} hair style portrait`}
                  className="w-full h-full object-cover transition-transform duration-1000 scale-102 group-hover:scale-105 filter brightness-95 group-hover:brightness-90"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Cover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

                {/* Text Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-3">
                  <span className="text-[9px] font-bold tracking-super text-white/70 block uppercase">
                    HAIR PATTERN
                  </span>
                  <h3 className="font-serif text-xl tracking-wide uppercase font-light">
                    {type.name}
                  </h3>
                  <p className="text-[10px] text-white/75 font-light leading-relaxed font-serif">
                    {type.description}
                  </p>
                  
                  <div className="text-[10px] font-bold tracking-super text-white flex items-center space-x-2 pt-2 border-b border-white/40 group-hover:border-white pb-1 w-fit uppercase">
                    <span>EXPLORE RITUAL</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Luxury Category Showcase Banners */}
      <section id="categories-showcase" className="bg-surface py-20 md:py-32 border-b border-editorial">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center space-y-3 mb-20">
            <span className="text-[10px] font-bold tracking-super text-secondary uppercase block">
              04 / COMPLETE THE RITUAL
            </span>
            <h2 className="font-serif text-4xl text-primary font-light tracking-tight">
              Shop by Formulation Category
            </h2>
            <div className="w-12 h-[1px] bg-primary/20 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <div
                key={category.id}
                id={`category-banner-${category.id}`}
                className="group relative aspect-[3/4] bg-[#EAE8E4] overflow-hidden border border-editorial"
              >
                {/* Background Image with elegant slower transition zoom */}
                <img
                  src={category.image}
                  alt={`${category.name} formulation banner`}
                  className="w-full h-full object-cover transition-transform duration-1000 scale-102 group-hover:scale-105 filter brightness-95 group-hover:brightness-90"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Cover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />

                {/* Text Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-8 text-white space-y-4">
                  <h3 className="font-serif text-2xl tracking-wide uppercase font-light">
                    {category.name}
                  </h3>
                  <p className="text-[11px] text-white/80 font-sans tracking-wide leading-relaxed uppercase">
                    Restore clinical elasticity, moisture, and mirror-like shine to your locks.
                  </p>
                  
                  <button
                    id={`shop-category-${category.id}`}
                    onClick={() => {
                      if (category.id === 'shampoo') {
                        navigate('/collection');
                      } else {
                        navigate('/collection');
                      }
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[10px] font-bold tracking-super text-white flex items-center space-x-2 cursor-pointer pt-2 border-b border-white/40 hover:border-white pb-1 w-fit uppercase"
                  >
                    <span>ENTER FORMULARY</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Editorial Journal Column */}
      <section id="journal" className="bg-surface-dim/20 py-24 md:py-36">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center space-y-10">
          <span className="text-[10px] font-bold tracking-super text-secondary uppercase block">
            05 / LUMINOUS ARCHIVE
          </span>
          
          <blockquote className="font-serif text-3xl md:text-4xl lg:text-5xl italic text-primary font-light leading-[1.3] max-w-3xl mx-auto">
            "We believe hair care is not a routine, but <br />
            a silent ceremony of clinical wellness."
          </blockquote>
          
          <div className="w-16 h-[1px] bg-primary/20 mx-auto" />
          
          <div className="space-y-1">
            <p className="text-[10px] font-bold tracking-super text-primary">
              DR. ELEANOR VANCE
            </p>
            <p className="text-[9px] font-bold tracking-editorial text-secondary uppercase">
              Chief Clinical Chemist, London Laboratories
            </p>
          </div>
          
          {/* Metadata Grid at bottom */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 pt-16 border-t border-editorial max-w-3xl mx-auto text-left">
            <div className="space-y-1">
              <p className="text-[9px] uppercase tracking-editorial text-secondary font-bold">Concept</p>
              <p className="text-xs font-serif text-primary italic">Silent Ceremony</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] uppercase tracking-editorial text-secondary font-bold">Location</p>
              <p className="text-xs font-serif text-primary italic">London Laboratories</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] uppercase tracking-editorial text-secondary font-bold">pH Level</p>
              <p className="text-xs font-serif text-primary italic">5.5 Homeostasis</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] uppercase tracking-editorial text-secondary font-bold">Status</p>
              <p className="text-xs font-serif text-primary italic">Certified Active</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
