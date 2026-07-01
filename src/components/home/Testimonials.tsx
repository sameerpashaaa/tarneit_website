'use client';

import { useState } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Zayd Al-Farsi',
    role: 'Local Resident',
    rating: 5,
    text: 'The best halal butcher in Tarneit! The mutton and scotch fillet are always incredibly fresh, clean, and perfectly marbled. The customer service is exceptionally warm.',
    location: 'Tarneit',
  },
  {
    id: 2,
    name: 'Mariam El-Saeed',
    role: 'Home Cook',
    rating: 5,
    text: 'Extremely clean shop and high-quality pasture-raised chicken. I appreciate the precise custom hand-trimming and portioning. It has become our family’s go-to butcher.',
    location: 'Truganina',
  },
  {
    id: 3,
    name: 'Hamza Yusuf',
    role: 'Catering Owner',
    rating: 5,
    text: 'Top-tier meat quality with full PAD-to-BLOCK traceability. Their marinated beef kebabs are legendary. Professional service and competitive prices every time.',
    location: 'Tarneit',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-16 md:py-24 bg-brand-primary-90/30 relative overflow-hidden" id="testimonials">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-secondary font-sans">Customer Stories</span>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-neutral font-bold tracking-tight mt-2 md:mt-3">
            What Our Community Says.
          </h2>
          <p className="text-brand-neutral/70 text-sm md:text-base mt-3 md:mt-4 max-w-2xl mx-auto font-sans">
            We are honored to serve local families with the finest meats. Don&apos;t just take our word for it—read their reviews.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                onClick={() => setActiveIndex(index)}
                className={`bg-brand-surface p-6 md:p-8 rounded-md border relative shadow-sm transition-all duration-300 cursor-pointer ${
                  index === activeIndex 
                    ? 'border-brand-primary scale-[1.01] shadow-md' 
                    : 'border-brand-primary-90 hover:border-brand-primary/50'
                }`}
              >
                {/* Quote Icon watermark */}
                <div className="absolute top-6 right-8 text-brand-primary/5 pointer-events-none">
                  <Quote size={48} className="stroke-[1.5]" />
                </div>

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="text-brand-secondary fill-brand-secondary stroke-[1.5] mr-0.5"
                    />
                  ))}
                </div>
                
                <p className="text-brand-neutral/80 text-sm md:text-base leading-relaxed mb-6 italic min-h-[100px] font-sans">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                
                <div className="border-t border-brand-primary-90 pt-4 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-brand-neutral text-sm tracking-wide font-sans">{testimonial.name}</p>
                    <p className="text-[11px] text-brand-neutral/55 mt-0.5 font-sans">{testimonial.location}, VIC</p>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-primary bg-brand-primary-90 px-2.5 py-1 rounded-sm border border-brand-primary/20">
                    Verified Buyer
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
