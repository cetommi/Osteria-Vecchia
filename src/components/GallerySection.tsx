/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { Eye, X, Image as ImageIcon } from 'lucide-react';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<'tutto' | 'cibo' | 'ambiente' | 'chef'>('tutto');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const tabs = [
    { id: 'tutto', label: 'Tutto' },
    { id: 'cibo', label: 'I Nostri Piatti' },
    { id: 'ambiente', label: 'Atmosfera & Sale' },
    { id: 'chef', label: 'Dietro le Quinte' },
  ];

  const filteredItems = activeTab === 'tutto'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(it => it.category === activeTab);

  return (
    <section id="galleria" className="py-24 bg-crema-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-terracotta-50 text-terracotta-700 font-bold tracking-widest text-[10px] uppercase px-3.5 py-1.5 rounded-full border border-terracotta-200/50 mb-4 animate-bounce-slow">
            <ImageIcon size={12} />
            <span>Emozioni da Condividere</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-bordeaux-800 tracking-tight">
            I Nostri Istanti
          </h2>
          <div className="w-16 h-1 bg-terracotta-500 mx-auto my-5 rounded-full" />
          <p className="text-gray-750 text-sm md:text-base">
            Esplora le foto dei piatti fumanti fatti in casa, le risate degli ospiti in sala e la calda passione che mettiamo in ogni portata.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4.5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-bordeaux-800 text-crema-50 shadow-md transform -translate-y-0.5'
                  : 'bg-crema-100 hover:bg-crema-200 text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                id={`gallery-item-${item.id}`}
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-square overflow-hidden rounded-2xl group shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-white cursor-pointer"
                onClick={() => setSelectedImage(item.image)}
              >
                {/* Image tag with required referrer restriction */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-bordeaux-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-5 text-left">
                  <div className="self-end bg-white/20 p-2 rounded-full text-white backdrop-blur-sm">
                    <Eye size={18} />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-terracotta-200">
                      {item.category === 'cibo' ? 'La Cucina' : item.category === 'ambiente' ? 'La Sala' : 'In Cucina'}
                    </span>
                    <h3 className="font-serif font-black text-crema-50 text-base leading-tight mt-1">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox / Full-screen modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            >
              {/* Escape-close overlay button */}
              <button
                id="close-lightbox-btn"
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 text-crema-200 hover:text-white p-2 bg-white/10 hover:bg-white/25 backdrop-blur-sm rounded-full transition-colors"
                aria-label="Chiudi visualizzatore"
              >
                <X size={24} />
              </button>

              <motion.div
                initial={{ scale: 0.93 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.93 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl border border-white/18"
              >
                <img
                  src={selectedImage}
                  alt="Ingrandimento galleria"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[85vh] object-contain bg-neutral-900"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
