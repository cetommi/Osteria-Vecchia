/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { Sparkles, HelpCircle, Utensils, Grid, List, ChefHat } from 'lucide-react';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<'tutti' | 'antipasti' | 'primi' | 'secondi' | 'dolci' | 'bevande'>('tutti');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'tutti', label: 'Tutto' },
    { id: 'antipasti', label: 'Antipasti' },
    { id: 'primi', label: 'Primi Piatti' },
    { id: 'secondi', label: 'Secondi' },
    { id: 'dolci', label: 'Dolci' },
    { id: 'bevande', label: 'Bevande' },
  ];

  const filteredItems = activeCategory === 'tutti'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(it => it.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-brand-graybg/40 relative border-y border-brand-graylight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-brand-graylight text-brand-black font-extrabold tracking-widest text-[10px] uppercase px-3.5 py-1.5 rounded border border-brand-graylight mb-4">
            <ChefHat size={12} className="text-brand-slate" />
            <span>Passione e Materie Prime Eccellenti</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-brand-black tracking-tight">
            I NOSTRI PIATTI
          </h2>
          <div className="w-16 h-0.5 bg-brand-black mx-auto my-5" />
          <p className="text-brand-slate text-sm md:text-base">
            Ingredienti sempre freschi, pasta fatta rigorosamente a mano ogni giorno e una continua riscoperta delle autentiche ricette storiche di Cremona.
          </p>
        </div>

        {/* Filters and View Toggles */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 pb-6 border-b border-brand-graylight">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center md:justify-start gap-1.5 bg-[#f2f2f5] p-1.5 rounded w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-4 py-2 text-xs font-extrabold uppercase tracking-widest rounded transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-brand-black text-brand-purewhite shadow-sm'
                    : 'text-brand-slate hover:bg-brand-graylight/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* View Toggles (Grid / List) */}
          <div className="flex items-center gap-2 self-end md:self-auto bg-brand-graylight p-1 rounded">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-colors cursor-pointer ${
                viewMode === 'grid' ? 'bg-brand-purewhite text-brand-black shadow-sm' : 'text-brand-muted hover:text-brand-black'
              }`}
              title="Vista Griglia"
              aria-label="Vista griglia"
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors cursor-pointer ${
                viewMode === 'list' ? 'bg-brand-purewhite text-brand-black shadow-sm' : 'text-brand-muted hover:text-brand-black'
              }`}
              title="Vista Menù Classico"
              aria-label="Vista menu classico"
            >
              <List size={18} />
            </button>
          </div>
        </div>

        {/* Menu Presentation Container */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            
            // GRID VIEW: Highly appetizing with photo cards
            <motion.div
              layout
              key="grid-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item, idx) => (
                <motion.div
                  layout
                  id={`menu-card-${item.id}`}
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="bg-brand-purewhite rounded overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-brand-graylight flex flex-col group hover:-translate-y-0.5"
                >
                  {/* Photo Container */}
                  <div className="relative aspect-4/3 overflow-hidden bg-brand-graylight">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                    
                    {/* Top Tag */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                        <span className="p-1 px-2.5 bg-brand-black/90 backdrop-blur-sm text-brand-purewhite text-[9px] font-extrabold uppercase tracking-widest rounded">
                          {item.tags[0]}
                        </span>
                      </div>
                    )}

                    {/* Price Tag Layer */}
                    <div className="absolute bottom-3 right-3 bg-brand-purewhite/95 backdrop-blur-sm p-1.5 px-3 rounded shadow-sm border border-brand-graylight font-bold text-xs text-brand-black">
                      € {item.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Description Box */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-serif font-black text-base text-brand-black tracking-tight leading-snug group-hover:text-brand-slate transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-brand-slate text-xs sm:text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Additional Tags list */}
                    {item.tags && item.tags.length > 1 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.tags.slice(1).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="bg-brand-graylight text-brand-slate text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            
            // CLASSIC LIST VIEW: Sophisticated typographic restaurant menu style
            <motion.div
              layout
              key="list-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-10 bg-brand-purewhite p-8 md:p-12 rounded border border-brand-graylight shadow-sm"
            >
              {filteredItems.map((item, idx) => (
                <motion.div
                  layout
                  id={`menu-row-${item.id}`}
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col space-y-1 pb-4 border-b border-dashed border-brand-graylight group"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif font-bold text-base md:text-lg text-brand-black group-hover:text-brand-slate transition-colors flex items-center gap-2">
                      {item.name}
                      {item.tags?.includes('Tipico Cremonese') && (
                        <span className="inline-block w-2 h-2 rounded bg-brand-black" title="Specialità Cremonese" />
                      )}
                    </h3>
                    <div className="h-px bg-brand-graylight flex-1 border-t border-dotted self-end mx-2" />
                    <span className="font-serif font-black text-sm md:text-base text-brand-black whitespace-nowrap">
                      € {item.price.toFixed(2)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-start gap-4">
                    <p className="text-brand-slate text-xs md:text-sm max-w-xl">
                      {item.description}
                    </p>
                    <div className="flex gap-1.5 flex-wrap self-center">
                      {item.tags?.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="bg-brand-graylight text-brand-slate text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Average Price Quote / Dietary Note */}
        <div className="mt-16 bg-brand-graybg p-6 rounded border border-brand-graylight flex flex-col md:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-purewhite text-brand-black rounded flex items-center justify-center border border-brand-graylight shadow-sm">
              <Sparkles size={16} />
            </div>
            <div>
              <p className="text-[9px] text-brand-muted font-bold uppercase tracking-widest">Esperienza Gastronomica</p>
              <p className="text-xs sm:text-sm font-bold text-brand-black">Spesa media indicativa: 20-30 € a persona bevande incluse.</p>
            </div>
          </div>
          <p className="text-xs text-brand-slate italic max-w-xs text-center md:text-right leading-relaxed">
            Disponibili varianti della nostra pasta fatta in casa senza glutine su richiesta. Comunicate eventuali allergie al nostro staff.
          </p>
        </div>

      </div>
    </section>
  );
}
