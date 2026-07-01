import { CheckCircle, Award, Users, Heart } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const values = [
    {
      icon: CheckCircle,
      title: 'Quality First',
      description: 'We never compromise. Every cut of meat meets our strict standard for taste, marbling, and tenderness.',
      border: 'border-brand-primary/20',
      textAccent: 'text-brand-primary'
    },
    {
      icon: Award,
      title: '100% Certified',
      description: 'Pure Zabihah. Our processes are fully halal compliant, verified from paddock to block.',
      border: 'border-brand-secondary/20',
      textAccent: 'text-brand-secondary'
    },
    {
      icon: Users,
      title: 'Expert Slicing',
      description: 'Decades of experience. Our master butchers offer custom portions, advice, and precision preparation.',
      border: 'border-brand-tertiary/20',
      textAccent: 'text-brand-tertiary'
    },
    {
      icon: Heart,
      title: 'Community Driven',
      description: 'Sourced with care. Proudly feeding Tarneit and the Wyndham community with pasture-raised local meats.',
      border: 'border-brand-accent-magenta/20',
      textAccent: 'text-brand-accent-magenta'
    },
  ];

  return (
    <div className="bg-brand-surface min-h-[100dvh] pt-[72px] md:pt-[96px] text-brand-neutral">
      {/* Hero Section */}
      <section className="relative py-24 bg-brand-primary-90/40 border-b border-brand-primary-90 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3 block font-sans">Our Heritage</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-serif text-brand-neutral mb-6 leading-none">
              About Tarneit <br />
              <span className="text-brand-secondary">Fresh Meats.</span>
            </h1>
            <p className="text-base md:text-lg text-brand-neutral/70 max-w-2xl leading-relaxed font-sans">
              Your trusted partner for premium pasture-raised halal meats. Sourced locally, hand-trimmed with care, and served with pride.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-brand-surface">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Asymmetric Quote block */}
            <div className="lg:col-span-5 bg-brand-primary-90/30 p-8 md:p-10 rounded-md border border-brand-primary-90 shadow-sm">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-secondary bg-brand-secondary/5 px-2 py-1 rounded-sm border border-brand-secondary/20 inline-block mb-6 font-sans">
                Artisan Quality
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-brand-neutral font-bold leading-snug mb-4">
                &ldquo;Honest butchery is an art form. We preserve the values of clean processing, pasture-raised sourcing, and hand-cut precision.&rdquo;
              </h3>
              <div className="flex items-center gap-3 pt-6 border-t border-brand-primary/15 mt-6">
                <div className="w-10 h-10 rounded-sm bg-brand-primary/10 flex items-center justify-center font-bold text-brand-primary border border-brand-primary/30">TFM</div>
                <div>
                  <p className="text-brand-neutral text-sm font-bold font-sans">Mohammed Ali</p>
                  <p className="text-xs text-brand-secondary font-semibold font-sans">Founder & Master Butcher</p>
                </div>
              </div>
            </div>

            {/* Right Column: Paragraphs */}
            <div className="lg:col-span-7 space-y-6 text-sm md:text-base text-brand-neutral/75 leading-relaxed max-w-[65ch] lg:pt-4 font-sans">
              <p>
                Welcome to Tarneit Fresh Meats, your premier destination for high-quality halal meats 
                in the Tarneit area. We are a family-owned business dedicated to providing our community 
                with the finest selection of fresh, halal-certified meats.
              </p>
              <p>
                Our journey began with a simple vision: to offer the Muslim community and all meat lovers 
                access to premium quality halal meats that are fresh, affordable, and conveniently located. 
                We work directly with trusted local Victorian suppliers and farms to ensure that every product meets 
                our strict quality standards.
              </p>
              <p>
                What sets us apart is our commitment to excellence in every aspect of our business. From 
                sourcing the best quality meats to employing skilled butchers who take pride in their craft, 
                we ensure that every customer receives products and service of the highest caliber.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-brand-primary-90/20 border-y border-brand-primary-90/40">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary font-sans">Foundational Pillars</span>
            <h2 className="font-serif text-3xl md:text-4xl text-brand-neutral font-bold mt-3">What We Stand For</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto lg:pt-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div 
                  key={index} 
                  className="bg-brand-surface p-8 rounded-md border border-brand-primary-90 shadow-sm text-center transition-all duration-300 hover:shadow-md"
                >
                  <div className="w-12 h-12 bg-brand-primary-90 rounded-sm flex items-center justify-center mx-auto mb-6 border border-brand-primary/10">
                    <Icon className={value.textAccent} size={24} />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-brand-neutral mb-3">{value.title}</h3>
                  <p className="text-xs text-brand-neutral/70 leading-relaxed font-sans">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Halal Certification Banner */}
      <section className="py-24 bg-brand-surface">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mx-auto bg-brand-surface border border-brand-secondary/30 text-brand-neutral p-8 md:p-12 rounded-md shadow-sm relative overflow-hidden">
            <div className="absolute w-[200px] h-[200px] rounded-full bg-brand-secondary/5 blur-[80px] pointer-events-none -top-1/4 -right-1/4" />
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full border-2 border-brand-secondary bg-brand-secondary/5 flex items-center justify-center mb-6">
                <span className="text-brand-secondary font-serif font-bold text-lg">حلال</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-neutral mb-4">100% Halal Certified</h2>
              <p className="text-xs md:text-sm leading-relaxed text-brand-neutral/80 max-w-2xl font-sans">
                All our meats are sourced exclusively from certified halal suppliers and are processed under strict Islamic dietary laws (Zabihah). We take our halal certification seriously and ensure complete compliance at every step of our supply chain. Our customers can shop with complete confidence and peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-brand-primary-90/25 border-t border-brand-primary-90 text-center">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="font-serif text-3xl md:text-4xl text-brand-neutral font-bold mb-4">Taste the Craftsmanship</h2>
          <p className="text-xs md:text-sm text-brand-neutral/70 mb-10 max-w-xl mx-auto font-sans">
            Experience the Tarneit Fresh Meats difference. Stop by our store or browse our products online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-sm mx-auto">
            <Link
              href="/products"
              className="px-8 py-4 bg-brand-primary hover:bg-brand-primary-60 text-white font-bold text-xs uppercase tracking-wider rounded-sm shadow-sm transition-all duration-300 text-center hover:scale-[1.01]"
            >
              Shop Our Products
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-transparent border border-brand-primary text-brand-primary font-bold text-xs uppercase tracking-wider rounded-sm transition-all duration-300 text-center hover:bg-brand-primary hover:text-white hover:scale-[1.01]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
