'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, ShieldAlert } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Our Products' },
    { href: '/#quality-promise', label: 'Quality Promise' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex items-center border-b ${
        isScrolled 
          ? 'h-[72px] md:h-[80px] bg-brand-surface shadow-md border-brand-primary-90' 
          : 'h-[80px] md:h-[96px] bg-brand-surface/95 border-brand-primary-90/50'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center space-x-4 group">
          <div className={`rounded bg-brand-primary flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-105 ${
            isScrolled ? 'w-10 h-10' : 'w-12 h-12 md:w-14 md:h-14'
          }`}>
            <span className={`text-white font-serif font-bold tracking-tight transition-all duration-300 ${
              isScrolled ? 'text-lg' : 'text-xl md:text-2xl'
            }`}>TFM</span>
          </div>
          <div className="flex flex-col">
            <span className={`text-brand-neutral font-bold tracking-tight font-sans transition-all duration-300 group-hover:text-brand-primary ${
              isScrolled ? 'text-base md:text-lg' : 'text-lg md:text-2xl'
            }`}>
              Tarneit Fresh Meats
            </span>
            <span className={`text-brand-neutral/60 font-semibold tracking-wider uppercase transition-all duration-300 ${
              isScrolled ? 'text-[9px]' : 'text-[10px] md:text-xs'
            }`}>
              Family Food Retailer
            </span>
          </div>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 font-semibold tracking-wide transition-all duration-300 ${
                  isScrolled ? 'text-sm' : 'text-base'
                } ${
                  isActive 
                    ? 'text-brand-primary' 
                    : 'text-brand-neutral/70 hover:text-brand-primary'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-brand-primary origin-left transition-transform duration-300 ${
                  isActive ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                }`} />
              </Link>
            );
          })}
        </nav>

        {/* Right: CTA & Cart */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            href="/cart"
            className="relative p-2 text-brand-neutral/80 hover:text-brand-primary transition-colors duration-300"
            aria-label="View shopping cart"
          >
            <ShoppingCart size={22} className="stroke-[2]" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-secondary text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow border border-brand-surface">
                {totalItems}
              </span>
            )}
          </Link>
          
          <Link
            href="/products"
            className={`font-semibold uppercase tracking-wider text-white rounded-sm bg-brand-primary hover:bg-brand-primary-60 shadow transition-all duration-300 hover:scale-[1.02] flex items-center justify-center ${
              isScrolled ? 'px-4 py-2 text-xs' : 'px-6 py-3 text-sm'
            }`}
            style={{ 
              minWidth: isScrolled ? '150px' : '180px', 
              minHeight: isScrolled ? '38px' : '48px' 
            }}
          >
            Shop Fresh Meats
          </Link>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex items-center space-x-4 md:hidden">
          <Link href="/cart" className="relative p-2 text-brand-neutral/80 hover:text-brand-primary transition-colors">
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-secondary text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border border-brand-surface">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-brand-neutral/80 hover:text-brand-primary p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <nav className={`absolute left-0 w-full bg-brand-surface border-b border-brand-primary-90 py-6 px-8 flex flex-col space-y-4 md:hidden shadow-lg animate-in fade-in slide-in-from-top-5 duration-350 z-50 transition-all duration-300 ${
          isScrolled ? 'top-[72px]' : 'top-[80px]'
        }`}>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`py-2 text-base font-semibold transition-colors border-b border-brand-primary-90/40 ${
                  isActive ? 'text-brand-primary' : 'text-brand-neutral/80 hover:text-brand-primary'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          
          <div className="pt-4 flex flex-col space-y-3">
            <div className="flex justify-between items-center text-xs text-brand-secondary font-bold">
              <span>Trading Hours</span>
              <span>8:00 AM – 7:00 PM</span>
            </div>
            <Link
              href="/products"
              className="w-full text-center py-3 text-sm font-semibold uppercase tracking-wider text-white rounded-sm bg-brand-primary hover:bg-brand-primary-60"
              onClick={() => setIsMenuOpen(false)}
            >
              Shop Fresh Meats
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
