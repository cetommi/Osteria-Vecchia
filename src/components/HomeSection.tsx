/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface HomeSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-16 flex items-center overflow-hidden bg-brand-purewhite">
      {/* Subtle minimalist background textures */}
      <div className="absolute inset-0 bg-brand-graybg/20 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-graylight/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-brand-graylight/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Sophisticated Slogan & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col text-left space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 self-start bg-brand-graylight text-brand-black font-extrabold tracking-widest text-[10px] uppercase px-3.5 py-1.5 rounded border border-brand-graylight">
              <Sparkles size={11} className="text-brand-slate" />
              <span>Osteria Autentica Cremonese</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-brand-black leading-[1.15] tracking-tight">
              Dove la Tradizione <br />
              <span className="text-brand-slate italic font-normal">si tramanda nel tempo</span>
            </h1>

            <p className="text-brand-slate text-sm md:text-base max-w-xl leading-relaxed">
              Nel cuore di Cremona, riscopri i sapori genuini di una volta. Dalla pasta tirata a mano alle nostre rinomate mostarde, ogni piatto racconta la passione e l’arte artigianale che ci contraddistingue.
            </p>

            {/* Micro-Review Summary from Maps */}
            <div className="flex items-center gap-3 py-1 bg-brand-graybg p-3 rounded border border-brand-graylight self-start">
              <div className="flex text-brand-black">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < 4 ? 'currentColor' : 'none'} className="text-current" />
                ))}
              </div>
              <span className="text-xs text-brand-slate font-medium">
                <strong className="text-brand-black">{RESTAURANT_INFO.avgRating}</strong> ({RESTAURANT_INFO.reviewsCount} recensioni su Google Maps)
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('prenota')}
                className="bg-brand-black hover:bg-brand-charcoal text-brand-purewhite font-bold uppercase tracking-widest text-xs px-8 py-4 rounded transition-all duration-300 hover:shadow shadow-sm cursor-pointer flex items-center gap-2"
              >
                <Calendar size={14} />
                <span>Prenota un Tavolo</span>
              </button>
              <button
                onClick={() => onNavigate('menu')}
                className="bg-brand-purewhite hover:bg-brand-graylight text-brand-black font-bold uppercase tracking-widest text-xs px-8 py-4 rounded border border-brand-graylight hover:border-brand-slate shadow-sm transition-all duration-300 flex items-center gap-2 group cursor-pointer"
              >
                <span>Esplora il Menù</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 duration-200" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-brand-graylight max-w-md">
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-bold text-brand-black">100%</span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-brand-muted">Pasta Fresca</span>
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-bold text-brand-black">IGP</span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-brand-muted">Salumi Locali</span>
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-bold text-brand-black">Zero KM</span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-brand-muted">Filiera Corta</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Elegant Typographic Manifesto (NO IMAGES AT ALL) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 w-full flex flex-col space-y-6"
          >
            <div className="border border-brand-graylight bg-brand-graybg/30 p-8 sm:p-10 rounded-lg flex flex-col space-y-6 relative">
              <div className="absolute top-4 right-4 text-[10px] uppercase tracking-widest text-brand-muted font-bold">Est. 2011</div>
              
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">La Nostra Filosofia</span>
                <h3 className="font-serif text-2xl font-bold text-brand-black tracking-tight">
                  Semplicità, Rispetto & Gusto
                </h3>
              </div>
              
              <div className="h-px bg-brand-graylight" />
              
              <p className="font-serif italic text-brand-slate text-base leading-relaxed">
                "Niente ingredienti superflui, nessuna finzione. Solo la pasta fresca tirata a mano ogni singola mattina, olio d'oliva delle nostre colline e il calore di una tavola apparecchiata con cura per gli amici."
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-[2px] bg-brand-black" />
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-black">La Nostra Filosofia Quotidiana</span>
              </div>

              <div className="mt-4 pt-6 border-t border-brand-graylight grid grid-cols-2 gap-4 text-left">
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-brand-black">Ingredienti</h4>
                  <p className="text-xs text-brand-slate mt-1">Materie prime accuratamente selezionate da piccoli produttori lombardi ed emiliani.</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-brand-black">Atmosfera</h4>
                  <p className="text-xs text-brand-slate mt-1">L'ambiente accogliente delle storiche osterie, dove il tempo sanno assecondarlo con pazienza.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
