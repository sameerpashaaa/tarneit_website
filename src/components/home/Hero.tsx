import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-brand-primary-90/50 to-brand-surface text-brand-neutral pt-[130px] pb-24 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Branding & Call to Action */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand-primary-90 text-brand-primary px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider">100% Halal Zabihah Certified</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-sans font-bold tracking-tight text-brand-neutral leading-[1.05]">
              Artisanal Fresh Cuts <br />
              <span className="text-brand-secondary">Prepared Daily.</span>
            </h1>
            
            <p className="text-base md:text-lg text-brand-neutral/75 max-w-xl leading-relaxed font-sans">
              From pasture-raised Australian farms directly to your family table. Experience the highest quality beef, lamb, chicken, and goat—hand-trimmed by our master butchers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/products"
                className="bg-brand-primary hover:bg-brand-primary-60 text-white font-bold text-sm uppercase tracking-wider rounded-sm shadow transition-all duration-300 hover:scale-[1.01] flex items-center justify-center text-center"
                style={{ width: '180px', height: '48px' }}
              >
                Shop Fresh Meats
              </Link>
              <Link
                href="/about"
                className="bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white font-bold text-sm uppercase tracking-wider rounded-sm transition-all duration-300 hover:scale-[1.01] flex items-center justify-center text-center"
                style={{ width: '180px', height: '48px' }}
              >
                Learn Our Story
              </Link>
            </div>
          </div>

          {/* Right: Framed Hero Image */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            {/* Saturated magenta decorative background offset band */}
            <div className="absolute -top-4 -left-4 w-full h-full bg-brand-secondary/10 rounded-md border border-brand-secondary/20 -z-10" />
            
            <div className="w-full aspect-[4/3] max-w-lg rounded-md overflow-hidden border-2 border-brand-primary-90 shadow-lg bg-brand-surface">
              <img
                src="https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80"
                alt="Premium fresh butcher meat cuts"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
