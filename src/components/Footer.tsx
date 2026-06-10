/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Facebook, Instagram, Heart, ArrowUp, UtensilsCrossed, ExternalLink } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-charcoal text-brand-graylight pt-16 pb-8 border-t border-brand-darkgray relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-brand-darkgray text-left">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-brand-purewhite rounded flex items-center justify-center text-brand-black shadow-sm">
                <UtensilsCrossed size={16} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-black text-lg text-brand-purewhite leading-tight tracking-tight">
                  Osteria Vecchia
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#8e8e93] font-bold -mt-0.5">
                  Del Quinto
                </span>
              </div>
            </div>

            <p className="text-xs text-brand-slate leading-relaxed">
              La storica osteria di Cremona dove l&apos;autenticità della pasta fresca fatta a mano incontra l&apos;allegria cordiale e i sapori genuini della tradizione.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-brand-darkgray hover:bg-brand-purewhite hover:text-brand-black transition-colors text-brand-graylight rounded"
                aria-label="Seguici su Facebook"
              >
                <Facebook size={14} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-brand-darkgray hover:bg-brand-purewhite hover:text-brand-black transition-colors text-brand-graylight rounded"
                aria-label="Seguici su Instagram"
              >
                <Instagram size={14} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-brand-purewhite uppercase tracking-widest text-xs border-b border-brand-darkgray pb-2">Link Rapidi</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {[
                { id: 'home', label: 'Home' },
                { id: 'menu', label: 'Il Nostro Menù' },
                { id: 'chi-siamo', label: 'La Nostra Storia' },
                { id: 'prenota', label: 'Riserva un Tavolo' },
                { id: 'contatti', label: 'Contatti & Orari' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-brand-purewhite transition-colors cursor-pointer text-brand-slate flex items-center gap-1.5"
                  >
                    <span>•</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contacts */}
          <div className="space-y-4 text-xs">
            <h4 className="font-serif font-bold text-brand-purewhite uppercase tracking-widest text-xs border-b border-brand-darkgray pb-2">Contatti</h4>
            <ul className="space-y-3 text-brand-slate leading-snug">
              <li>
                <strong className="block text-brand-purewhite">Indirizzo:</strong>
                <span className="text-brand-graylight">{RESTAURANT_INFO.address}</span>
              </li>
              <li>
                <strong className="block text-brand-purewhite">Telefono Fisso/Mobile:</strong>
                <a href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, '')}`} className="text-brand-graylight hover:underline hover:text-brand-purewhite font-extrabold">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li>
                <strong className="block text-brand-purewhite">E-mail:</strong>
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="text-brand-graylight hover:underline hover:text-brand-purewhite">
                  {RESTAURANT_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Typical Cremonese highlight and meta-desc */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-brand-purewhite uppercase tracking-widest text-xs border-b border-brand-darkgray pb-2">La Nostra Cucina</h4>
            <p className="text-xs text-brand-slate leading-relaxed">
              Vieni a provare i famosi <strong className="text-brand-purewhite font-semibold">Tortelli di Zucca</strong> con mostarda o i <strong className="text-brand-purewhite font-semibold">Marubini ai Tre Brodi</strong>, un unicum culinario d&apos;eccellenza della provincia lombarda.
            </p>
            <div className="p-3.5 bg-brand-darkgray/55 border border-brand-darkgray rounded">
              <span className="block text-[10px] font-bold text-brand-slate uppercase tracking-widest leading-none">Spesa Media</span>
              <span className="text-sm font-semibold text-brand-purewhite block mt-1">20 - 30 € a persona</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: copyright and scroll top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted">
          <div className="flex items-center gap-1.5 text-center sm:text-left">
            <span>© {new Date().getFullYear()} Osteria Vecchia Del Quinto. Tutti i diritti riservati. Fatto con</span>
            <Heart size={12} className="text-brand-purewhite fill-brand-purewhite" />
            <span>per la gastronomia italiana.</span>
          </div>

          {/* Social media legal anchor / credits */}
          <div className="flex items-center gap-6">
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-purewhite transition-colors flex items-center gap-1 hover:underline"
            >
              <span>Recensioni Google</span>
              <ExternalLink size={11} />
            </a>
            
            <button
              onClick={handleScrollTop}
              className="p-2 bg-brand-darkgray hover:bg-brand-purewhite hover:text-brand-black text-brand-purewhite rounded transition-all shadow-md group border border-brand-darkgray cursor-pointer"
              title="Torna in alto"
              aria-label="Torna in cima alla pagina"
            >
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
