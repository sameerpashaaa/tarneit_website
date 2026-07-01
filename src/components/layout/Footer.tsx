'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Calendar, Compass, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setMessage('Thank you for subscribing!');
    setEmail('');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <footer className="bg-brand-surface text-brand-neutral border-t border-brand-primary-90 relative overflow-hidden">
      {/* Brand announcement/assurance ribbon */}
      <div className="bg-brand-primary-90 text-brand-primary py-3.5 border-b border-brand-primary/10">
        <div className="container mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold uppercase tracking-widest text-center sm:text-left">
          <span>100% Zabihah Halal Certified Pasture-Raised Meat</span>
          <span>Open Daily: 8:00 AM – 7:00 PM</span>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand details */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-9 h-9 rounded bg-brand-primary flex items-center justify-center">
                <span className="text-white font-serif text-sm font-bold">TFM</span>
              </div>
              <h3 className="text-brand-neutral font-serif font-bold text-lg tracking-wide">Tarneit Fresh Meats</h3>
            </div>
            
            <p className="text-xs md:text-sm text-brand-neutral/75 leading-relaxed mb-6">
              Your trusted family purveyor of premium halal meats in Tarneit. We strive to provide pasture-raised, ethically-sourced meats with professional craftsmanship and competitive pricing.
            </p>
            
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-sm border border-brand-primary-90 bg-brand-surface flex items-center justify-center text-brand-neutral/70 hover:text-brand-secondary hover:border-brand-secondary transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-sm border border-brand-primary-90 bg-brand-surface flex items-center justify-center text-brand-neutral/70 hover:text-brand-secondary hover:border-brand-secondary transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="text-white font-serif font-bold text-sm tracking-widest uppercase mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3 text-xs md:text-sm">
              <li>
                <Link href="/" className="text-brand-neutral/75 hover:text-brand-secondary transition-colors duration-300">Home</Link>
              </li>
              <li>
                <Link href="/products" className="text-brand-neutral/75 hover:text-brand-secondary transition-colors duration-300">Our Products</Link>
              </li>
              <li>
                <Link href="/#quality-promise" className="text-brand-neutral/75 hover:text-brand-secondary transition-colors duration-300">Quality Promise</Link>
              </li>
              <li>
                <Link href="/about" className="text-brand-neutral/75 hover:text-brand-secondary transition-colors duration-300">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="text-brand-neutral/75 hover:text-brand-secondary transition-colors duration-300">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-white font-serif font-bold text-sm tracking-widest uppercase mb-6">
              Contact Details
            </h3>
            <ul className="space-y-4 text-xs md:text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="text-brand-secondary mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed text-brand-neutral/75">
                  123 Tarneit Road<br />Tarneit VIC 3029
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-brand-secondary flex-shrink-0" />
                <a href="tel:0383948888" className="text-brand-neutral/75 hover:text-brand-secondary transition-colors duration-300">
                  (03) 8394 8888
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-brand-secondary flex-shrink-0" />
                <a href="mailto:info@tarneitfreshmeats.com.au" className="text-brand-neutral/75 hover:text-brand-secondary transition-colors duration-300">
                  info@tarneitfreshmeats.com.au
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Trading Hours */}
          <div>
            <h3 className="text-white font-serif font-bold text-sm tracking-widest uppercase mb-6 flex items-center space-x-2">
              <Calendar size={16} className="text-brand-secondary" />
              <span>Trading Hours</span>
            </h3>
            <div className="space-y-2 text-xs md:text-sm">
              <div className="flex justify-between border-b border-brand-primary-90 pb-1.5">
                <span className="font-medium">Monday - Friday:</span>
                <span className="text-brand-secondary font-semibold">8am - 7pm</span>
              </div>
              <div className="flex justify-between border-b border-brand-primary-90 pb-1.5">
                <span className="font-medium">Saturday:</span>
                <span className="text-brand-secondary font-semibold">8am - 6pm</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Sunday:</span>
                <span className="text-brand-secondary font-semibold">9am - 5pm</span>
              </div>
            </div>
            
            {/* Certification logo seal */}
            <div className="mt-6 pt-4 border-t border-brand-primary-90 flex items-center space-x-2">
              <div className="w-8 h-8 rounded-sm border border-brand-secondary flex items-center justify-center text-brand-secondary text-[10px] font-bold bg-brand-primary-90/40">
                حلال
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary flex items-center gap-1">
                <ShieldCheck size={12} />
                <span>Zabihah Certified</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright details */}
      <div className="border-t border-brand-primary-90 bg-brand-primary-90/30">
        <div className="container mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-xs text-brand-neutral/55 gap-4">
          <p>
            © {new Date().getFullYear()} Tarneit Fresh Meats. All rights reserved.
          </p>
          <p>
            Built with dedication for quality halal meats
          </p>
        </div>
      </div>
    </footer>
  );
}
