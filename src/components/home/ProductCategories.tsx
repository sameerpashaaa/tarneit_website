'use client';

import Link from 'next/link';
import { ArrowRight, Flame } from 'lucide-react';

const categories = [
  {
    name: 'Premium Beef',
    slug: 'beef',
    description: 'Fine marbled rump steak, scotch fillet, and premium lean mince.',
    image: '/images/categories/category-beef.jpg',
    border: 'border-brand-primary/20',
    gridSpan: 'md:col-span-4'
  },
  {
    name: 'Tender Lamb',
    slug: 'lamb',
    description: 'Succulent lamb chops, whole roasting legs, and tender shoulder cuts.',
    image: '/images/categories/category-lamb.jpg',
    border: 'border-brand-secondary/20',
    gridSpan: 'md:col-span-2'
  },
  {
    name: 'Free-Range Chicken',
    slug: 'chicken',
    description: 'Skinless breast fillets, juicy thigh fillets, drumsticks, and wings.',
    image: '/images/categories/category-chicken.jpg',
    border: 'border-brand-primary-90/30',
    gridSpan: 'md:col-span-2'
  },
  {
    name: 'Tender Goat',
    slug: 'goat',
    description: 'Fresh curry cut and tender goat leg cuts for slow-cooked perfection.',
    image: '/images/categories/category-goat.jpg',
    border: 'border-brand-tertiary/20',
    gridSpan: 'md:col-span-2'
  },
  {
    name: 'Specialty & Marinated',
    slug: 'specialty',
    description: 'Pre-marinated kebabs, spiced lamb kofta, and premium sausages.',
    image: '/images/categories/category-specialty.jpg',
    border: 'border-brand-accent-magenta/20',
    gridSpan: 'md:col-span-2'
  }
];

function CategoryIcon({ slug }: { slug: string }) {
  switch (slug) {
    case 'beef':
      return (
        <svg className="w-7 h-7 text-brand-primary stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.5 2 2 6.5 2 12c0 4.5 3 7.5 7 9 2 .7 4 .2 5.5-1 2-1.5 5-2 6-4.5.8-2 .5-4.5-.5-6.5-1.5-3-4.5-7-8-7z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11c-1 0-2 .5-2 1.5s1 1.5 2 1.5 2-.5 2-1.5-1-1.5-2-1.5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 12.5h2M14 12.5H8.5c-2.5 0-4.5-1.5-4.5-3.5" />
        </svg>
      );
    case 'lamb':
      return (
        <svg className="w-7 h-7 text-brand-secondary stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6a6 6 0 00-6 6c0 1.62.64 3.09 1.69 4.19M16.31 16.19A5.99 5.99 0 0018 12c0-3.31-2.69-6-6-6" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 12h3M12 10.5v3" />
        </svg>
      );
    case 'chicken':
      return (
        <svg className="w-7 h-7 text-brand-primary-60 stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.2 0-2.4.4-3.4 1.2M7.2 6.2c-1.8 1.8-2.6 4.3-2.2 6.8l.5 3.3c.2 1.2.9 2.2 2 2.7l3 1.5c1 .5 2.2.5 3.2 0l3-1.5c1.1-.5 1.8-1.5 2-2.7l.5-3.3c.4-2.5-.4-5-2.2-6.8l-1.4-1.4C14.4 3.4 13.2 3 12 3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM15 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 13v3M10 14.5h4" />
        </svg>
      );
    case 'goat':
      return (
        <svg className="w-7 h-7 text-brand-tertiary stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 8.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5S10 10.83 10 10s-.67-1.5-1.5-1.5zM15.5 8.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5S17 10.83 17 10s-.67-1.5-1.5-1.5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14c-2 0-3.5-1-3.5-2.5S10 9.5 12 9.5s3.5 1 3.5 2.5S14 14 12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12h12" />
        </svg>
      );
    case 'specialty':
    default:
      return (
        <svg className="w-7 h-7 text-brand-accent-magenta stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 21l14-14M19 3l-6 6M12 12L7 17M8 8l8 8" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 5a2 2 0 11-4 0 2 2 0 014 0zM21 19a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      );
  }
}

export default function ProductCategories() {
  return (
    <section className="py-24 bg-brand-surface relative overflow-hidden" id="categories">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-brand-primary-90/30 blur-[120px] pointer-events-none -top-1/4 -left-1/4" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary">Explore Our Selection</span>
          <h2 className="font-serif text-4xl md:text-5xl text-brand-neutral font-bold tracking-tight mt-3">
            Premium Meat Categories.
          </h2>
          <p className="text-brand-neutral/70 text-sm md:text-base mt-4 max-w-2xl mx-auto">
            Choose from our curated range of 100% Halal certified, pasture-raised meats, hand-trimmed fresh daily.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-6 md:gap-8">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className={`group block relative rounded-md overflow-hidden border ${category.border} bg-brand-neutral shadow-sm transition-all duration-300 hover:scale-[1.01] hover:shadow-md ${category.gridSpan}`}
            >
              {/* Category Background Image */}
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85"
              />
              
              {/* Dark Ambient Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/35 z-10 transition-opacity duration-300 group-hover:opacity-90" />

              {/* Card layout body */}
              <div className="p-6 md:p-8 h-full flex flex-col justify-between min-h-[200px] md:min-h-[260px] relative z-20">
                
                <div>
                  <div className="flex items-center justify-between mb-4 md:mb-6">
                    <div className="w-12 h-12 rounded-full bg-white/95 shadow-md flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                      <CategoryIcon slug={category.slug} />
                    </div>
                    <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest text-brand-secondary bg-black/40 px-2.5 py-1 rounded-sm border border-brand-secondary/30 backdrop-blur-xs flex items-center space-x-1">
                      <Flame size={10} className="text-brand-secondary" />
                      <span>Fresh Cut</span>
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-xl md:text-2xl text-[#FFF5F0] font-bold tracking-tight mb-2 md:mb-3 group-hover:text-brand-secondary transition-colors">
                    {category.name}
                  </h3>
                  
                  <p className="text-[#E5DDD5] text-xs md:text-sm leading-relaxed mb-4 md:mb-6 font-sans">
                    {category.description}
                  </p>
                </div>

                <div className="flex items-center space-x-2 text-[#FFF5F0] group-hover:text-brand-secondary font-bold text-[10px] md:text-xs uppercase tracking-wider transition-colors duration-300 mt-2">
                  <span>Shop Collection</span>
                  <div className="transform translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
