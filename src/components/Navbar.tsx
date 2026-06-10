/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menù' },
    { id: 'chi-siamo', label: 'Chi Siamo' },
    { id: 'prenota', label: 'Prenota' },
    { id: 'contatti', label: 'Contatti' },
  ];

  const handleClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-brand-purewhite/95 backdrop-blur-md shadow-sm border-b border-brand-graylight py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleClick('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 bg-brand-black rounded flex items-center justify-center text-brand-purewhite transition-transform group-hover:scale-105 duration-300 shadow-sm">
              <UtensilsCrossed size={18} />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg md:text-xl text-brand-black tracking-tight leading-tight">
                Osteria Vecchia
              </span>
              <span className="text-[10px] uppercase tracking-widest text-brand-slate font-extrabold -mt-0.5">
                Del Quinto
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleClick(link.id)}
                className={`text-xs tracking-widest transition-all uppercase duration-200 cursor-pointer relative hover:text-brand-black ${
                  activeSection === link.id
                    ? 'text-brand-black font-extrabold'
                    : 'text-brand-slate font-medium'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1.5 left-0 right-0 h-[3px] bg-brand-black rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop CTA Booking & Phone */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="tel:3389904814"
              className="flex items-center gap-1.5 text-xs font-semibold text-brand-charcoal bg-brand-graylight hover:bg-brand-graylight/70 px-3 py-2 rounded border border-transparent transition-colors duration-200"
            >
              <Phone size={13} className="text-brand-slate" />
              <span>338 990 4814</span>
            </a>
            <button
              onClick={() => handleClick('prenota')}
              className="bg-brand-black hover:bg-brand-charcoal text-brand-purewhite font-bold uppercase tracking-widest text-[10px] px-5 py-2.5 rounded shadow-sm transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
            >
              Prenota ora
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => handleClick('prenota')}
              className="sm:hidden bg-brand-black hover:bg-brand-charcoal text-brand-purewhite font-bold uppercase tracking-widest text-[9px] px-3.5 py-2 rounded shadow-sm transition-all duration-300"
            >
              Prenota
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-brand-black hover:bg-brand-graylight rounded transition-colors focus:outline-none"
              aria-label="Apri menu nav"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-45"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-brand-purewhite border-l border-brand-graylight z-50 shadow-2xl p-6 flex flex-col pt-24"
            >
              <div className="flex flex-col gap-6 font-semibold text-base text-brand-black">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleClick(link.id)}
                    className={`text-left py-2 border-b border-brand-graylight flex items-center justify-between ${
                      activeSection === link.id
                        ? 'text-brand-black font-extrabold pl-2 border-l-2 border-l-brand-black border-b-transparent'
                        : 'text-brand-slate'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-brand-muted">→</span>
                  </button>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-4 border-t border-brand-graylight pt-6">
                <a
                  href="tel:3389904814"
                  className="flex items-center justify-center gap-2 w-full text-center py-3 rounded border border-brand-graylight text-brand-black text-sm hover:bg-brand-graylight transition-colors"
                >
                  <Phone size={15} className="text-brand-slate" />
                  Chiama: 338 990 4814
                </a>
                <button
                  onClick={() => handleClick('prenota')}
                  className="w-full bg-brand-black hover:bg-brand-charcoal text-brand-purewhite text-center py-3 rounded text-xs font-bold uppercase tracking-widest shadow-sm transition-all"
                >
                  Prenota un tavolo
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
