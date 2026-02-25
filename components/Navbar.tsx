import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { APP_DATA } from '../constants';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-12 py-4',
        isScrolled ? 'glass-nav py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#inicio" className="flex items-center group">
          <img 
            src={APP_DATA.hero.logoUrl} 
            alt="Prime Padel" 
            className="h-14 w-14 rounded-full object-cover border-2 border-gold/20 group-hover:scale-110 transition-transform"
          />
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {APP_DATA.navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[11px] font-bold uppercase tracking-widest text-offwhite/60 hover:text-gold transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a
            href={APP_DATA.contact.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-vibrant hover:bg-vibrant-hover text-white px-8 py-3 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all shadow-lg shadow-vibrant/20"
          >
            Reservar
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-offwhite"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-prime border-b border-white/10 p-6 lg:hidden flex flex-col gap-4"
          >
            {APP_DATA.navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-offwhite hover:text-gold"
              >
                {item.name}
              </a>
            ))}
            <a
              href={APP_DATA.contact.bookingUrl}
              className="bg-vibrant text-white text-center py-4 rounded-full font-bold mt-4"
            >
              Agendar Horário
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
