import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { ArrowRight, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      id={`product-card-${product.id}`}
      className="group flex flex-col h-full bg-surface-bright relative border border-editorial hover:border-editorial-strong transition-all duration-500 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Container */}
      <div
        onClick={() => onSelect(product)}
        className="aspect-[3/4] w-full bg-surface-dim overflow-hidden relative cursor-pointer"
      >
        {/* Best Seller Tag */}
        {product.isBestSeller && (
          <span className="absolute top-4 left-4 z-10 bg-primary text-surface text-[8px] font-bold tracking-super px-3 py-1.5 rounded-none">
            BEST SELLER
          </span>
        )}

        {/* Primary Image */}
        <img
          src={product.primaryImage}
          alt={product.name}
          className={`w-full h-full object-cover transition-opacity duration-700 absolute inset-0 ${
            isHovered && product.secondaryImage ? 'opacity-0' : 'opacity-100'
          }`}
          referrerPolicy="no-referrer"
        />

        {/* Secondary Image (Hover Swap) */}
        {product.secondaryImage && (
          <img
            src={product.secondaryImage}
            alt={`${product.name} alternate view`}
            className={`w-full h-full object-cover transition-opacity duration-700 absolute inset-0 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            referrerPolicy="no-referrer"
          />
        )}

        {/* Hover Quick Add Action Button */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-10 bg-gradient-to-t from-black/20 to-transparent">
          <button
            id={`quick-add-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, product.sizes[0]);
            }}
            className="w-full bg-surface-bright hover:bg-primary hover:text-surface text-primary text-[9px] font-bold tracking-super py-3 transition-colors duration-300 flex items-center justify-center space-x-2 cursor-pointer rounded-none border border-editorial"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>QUICK ADD — ${product.price.toFixed(2)}</span>
          </button>
        </div>
      </div>

      {/* Product Description Info */}
      <div className="p-5 flex flex-col flex-1 justify-between bg-surface-bright">
        <div className="space-y-3">
          {/* Sub-category Label */}
          <p className="text-[9px] font-bold tracking-editorial text-secondary uppercase">
            {product.subCategory}
          </p>

          {/* Product Name */}
          <button
            id={`card-title-btn-${product.id}`}
            onClick={() => onSelect(product)}
            className="block text-left text-xs md:text-sm font-bold tracking-editorial text-primary hover:text-secondary transition-colors cursor-pointer w-full uppercase"
          >
            {product.name}
          </button>

          {/* Core Benefit snippet */}
          <p className="text-[12px] text-on-surface-variant font-serif leading-relaxed line-clamp-3 pr-2">
            {product.description}
          </p>
        </div>

        {/* Pricing and Action */}
        <div className="flex items-center justify-between pt-4 border-t border-editorial mt-5">
          <span className="text-[11px] font-bold tracking-editorial text-primary">
            ${product.price.toFixed(2)}
          </span>
          
          <button
            id={`view-detail-link-${product.id}`}
            onClick={() => onSelect(product)}
            className="text-[9px] font-bold tracking-super text-primary flex items-center space-x-1 hover:text-secondary transition-colors cursor-pointer uppercase"
          >
            <span>DISCOVER</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
