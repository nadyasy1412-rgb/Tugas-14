import React, { useEffect, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50);
  });
  const navLinks = [
  {
    name: 'Beranda',
    href: '#home'
  },
  {
    name: 'Isu',
    href: '#stats'
  },
  {
    name: 'Perspektif',
    href: '#perspectives'
  },
  {
    name: 'Data',
    href: '#timeline'
  }];

  return (
    <motion.nav
      initial={{
        y: -100
      }}
      animate={{
        y: 0
      }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-4' : 'bg-transparent py-6'}`}>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a
          href="#home"
          className="text-2xl font-serif font-bold tracking-tight flex items-center gap-2">
          
          Kampus<span className="text-accent-cyan">.AI</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6 text-sm font-medium text-cream-muted">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="hover:text-cream transition-colors">
              
                {link.name}
              </a>
            )}
          </div>
          <a
            href="#cta"
            className="px-5 py-2.5 text-sm font-medium bg-white text-navy-950 rounded-full hover:bg-cream transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            
            Gabung Diskusi
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-cream"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen &&
      <motion.div
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="absolute top-full left-0 right-0 glass-panel border-t border-white/10 p-6 flex flex-col gap-4 md:hidden">
        
          {navLinks.map((link) =>
        <a
          key={link.name}
          href={link.href}
          onClick={() => setMobileMenuOpen(false)}
          className="text-lg font-medium text-cream-muted hover:text-cream">
          
              {link.name}
            </a>
        )}
          <a
          href="#cta"
          onClick={() => setMobileMenuOpen(false)}
          className="mt-4 px-5 py-3 text-center font-medium bg-white text-navy-950 rounded-full">
          
            Gabung Diskusi
          </a>
        </motion.div>
      }
    </motion.nav>);

}