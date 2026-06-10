/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, X, Gift, Calendar } from 'lucide-react';

export default function PromoBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show banner after 1.5 seconds for visual elegance
    const timer = setTimeout(() => {
      // Check if user dismissed it in this session already
      const isDismissed = sessionStorage.getItem('promoDismissed');
      if (!isDismissed) {
        setIsVisible(true);
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('promoDismissed', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="promo-banner-container"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="fixed top-0 left-0 right-0 z-50 bg-brand-charcoal text-brand-purewhite shadow-lg border-b border-brand-darkgray px-4 py-3 sm:px-6 md:py-2.5"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4">
            <div className="flex items-center gap-3 text-center md:text-left">
              <span className="p-1 px-2.5 bg-brand-purewhite text-brand-black text-[10px] font-extrabold uppercase tracking-widest rounded flex items-center gap-1.5 shadow-sm">
                <Sparkles size={11} className="text-brand-black" /> Evento Speciale
              </span>
              <p className="text-sm font-medium tracking-wide text-brand-graylight">
                <span className="text-brand-purewhite font-semibold font-serif italic text-sm">Ogni Giovedì Sera:</span>{' '}
                Abbuffata di Tortelli alla Zucca fatti a mano e Calice di Gutturnio a soli <strong className="text-white">€22</strong>!
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <a
                href="#prenota"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('prenota')?.scrollIntoView({ behavior: 'smooth' });
                  setIsVisible(false); // Clean dismiss on booking intent
                }}
                className="text-[10px] bg-brand-purewhite hover:bg-brand-graylight text-brand-black font-extrabold uppercase tracking-widest px-4 py-1.5 rounded transition-all duration-300 shadow-sm"
              >
                Invia Prenotazione
              </a>
              <button
                id="close-promo-btn"
                onClick={handleDismiss}
                className="text-brand-muted hover:text-white p-1 rounded-full transition-colors duration-200"
                aria-label="Chiudi annuncio"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
