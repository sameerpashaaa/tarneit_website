'use client';

import { useCart } from '@/context/CartContext';
import { ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  unit: string;
  image?: string;
  inStock?: boolean;
  description?: string;
}

export default function ProductCard({
  id,
  name,
  price,
  unit,
  image,
  inStock = true,
  description,
}: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!inStock) return;
    addItem({ id, name, price, unit, image });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group bg-brand-surface rounded-md overflow-hidden border border-brand-primary-90 shadow-sm transition-all duration-300 flex flex-col justify-between h-full hover:scale-[1.01] hover:shadow-md">
      
      {/* Product Image */}
      <div className="relative h-52 w-full bg-brand-primary-90/20 flex items-center justify-center overflow-hidden border-b border-brand-primary-90">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="filter drop-shadow transition-transform duration-500 group-hover:scale-110 text-brand-primary">
            <svg className="w-16 h-16 stroke-[1.25]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.5 2 2 6.5 2 12c0 4.5 3 7.5 7 9 2 .7 4 .2 5.5-1 2-1.5 5-2 6-4.5.8-2 .5-4.5-.5-6.5-1.5-3-4.5-7-8-7z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11c-1 0-2 .5-2 1.5s1 1.5 2 1.5 2-.5 2-1.5-1-1.5-2-1.5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 12.5h2M14 12.5H8.5c-2.5 0-4.5-1.5-4.5-3.5" />
            </svg>
          </div>
        )}
        
        {/* Halal Small Badge */}
        <div className="absolute top-3 left-3 bg-[#2C5F2D] border border-white/20 rounded-sm px-2.5 py-1 flex items-center space-x-1 shadow-sm">
          <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
          <span className="text-[9px] font-bold text-white uppercase tracking-wider">Halal</span>
        </div>

        {!inStock && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center">
            <span className="border border-brand-error text-brand-error bg-white/95 px-4 py-1.5 rounded-sm font-bold text-xs uppercase tracking-widest">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="font-serif text-xl font-bold text-brand-neutral mb-2 group-hover:text-brand-primary transition-colors line-clamp-1">
            {name}
          </h3>
          {description ? (
            <p className="text-xs text-brand-neutral/75 mb-4 line-clamp-2 leading-relaxed h-8 font-sans">
              {description}
            </p>
          ) : (
            <p className="text-xs text-brand-neutral/55 mb-4 italic leading-relaxed h-8 font-sans">
              Premium grade cut prepared by hand by our head butchers.
            </p>
          )}
        </div>
        
        <div>
          <div className="flex items-baseline justify-between mb-5">
            <div>
              <span className="text-2xl font-serif font-bold text-brand-primary">
                ${price.toFixed(2)}
              </span>
              <span className="text-xs text-brand-neutral/55 ml-1">/ {unit}</span>
            </div>
            {inStock && (
              <span className="text-[10px] text-[#2C5F2D] uppercase font-bold tracking-wider flex items-center space-x-1 font-sans">
                <span className="w-1 h-1 rounded-full bg-[#2C5F2D]" />
                <span>Available</span>
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!inStock || added}
            className={`w-full py-3 px-4 rounded-sm font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 ${
              !inStock
                ? 'bg-brand-primary-90 text-brand-neutral/30 cursor-not-allowed border border-brand-primary-90'
                : added
                ? 'bg-brand-secondary text-white border border-transparent'
                : 'bg-brand-primary hover:bg-brand-primary-60 text-white border border-transparent shadow-sm hover:scale-[1.01]'
            }`}
          >
            {added ? (
              <>
                <Check size={14} className="stroke-[3]" />
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingCart size={14} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
