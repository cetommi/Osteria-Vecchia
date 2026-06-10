/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { OPENING_HOURS, RESTAURANT_INFO } from '../data';
import { MapPin, Phone, Mail, Clock, Map, Navigation, ArrowUpRight, Share2, Star } from 'lucide-react';

export default function ContactSection() {
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [openingStatusStr, setOpeningStatusStr] = useState('Chiuso');

  // Algorithm to calculate open/closed state dynamically
  useEffect(() => {
    const checkOpenState = () => {
      const now = new Date();
      const currentDayIdx = now.getDay(); // 0 is Sunday, 1 is Monday ... 6 is Saturday
      
      // Map JS day indices to Italian day coordinates
      // JS: 0=Domenica, 1=Lunedì, 2=Martedì, 3=Mercoledì, 4=Giovedì, 5=Venerdì, 6=Sabato
      const dayMap: { [key: number]: string } = {
        0: 'Domenica',
        1: 'Lunedì',
        2: 'Martedì',
        3: 'Mercoledì',
        4: 'Giovedì',
        5: 'Venerdì',
        6: 'Sabato'
      };
      
      const todayItalianName = dayMap[currentDayIdx];
      const todayHoursObj = OPENING_HOURS.find(h => h.day === todayItalianName);
      
      if (!todayHoursObj || !todayHoursObj.isOpen) {
        setIsOpenNow(false);
        setOpeningStatusStr('Chiuso oggi');
        return;
      }

      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      // Check against standard shift structures
      // Shift 1: 12:00 - 14:30 (720 min - 870 min) (Saturday/Sunday covers till 15:00 which is 900 min)
      // Shift 2: 18:00 - 23:30 (1080 min - 1410 min) (Saturday covers till 00:00/24:00 which is 1440 min)
      let open = false;
      let nextAction = '';

      if (currentDayIdx === 1) {
        // Monday is closed
        open = false;
        nextAction = 'Apre domani alle 12:00';
      } else if (currentDayIdx === 6) {
        // Saturday
        const lunchOpen = 12 * 60; // 12:00
        const lunchClose = 15 * 60; // 15:00
        const dinnerOpen = 18 * 60; // 18:00
        const dinnerClose = 24 * 60; // 00:00
        
        if (currentMinutes >= lunchOpen && currentMinutes < lunchClose) {
          open = true;
          nextAction = 'Aperto · Chiude alle 15:00';
        } else if (currentMinutes >= dinnerOpen && currentMinutes < dinnerClose) {
          open = true;
          nextAction = 'Aperto · Chiude a mezzanotte';
        } else if (currentMinutes < lunchOpen) {
          nextAction = 'Chiuso · Apre alle 12:00';
        } else if (currentMinutes >= lunchClose && currentMinutes < dinnerOpen) {
          nextAction = 'Chiuso · Riapre alle 18:00';
        } else {
          nextAction = 'Chiuso · Apre domani alle 12:00';
        }
      } else if (currentDayIdx === 0) {
        // Sunday
        const lunchOpen = 12 * 60;
        const lunchClose = 15 * 60;
        const dinnerOpen = 18 * 60;
        const dinnerClose = 23 * 60 + 30; // 23:30

        if (currentMinutes >= lunchOpen && currentMinutes < lunchClose) {
          open = true;
          nextAction = 'Aperto · Chiude alle 15:00';
        } else if (currentMinutes >= dinnerOpen && currentMinutes < dinnerClose) {
          open = true;
          nextAction = 'Aperto · Chiude alle 23:30';
        } else if (currentMinutes < lunchOpen) {
          nextAction = 'Chiuso · Apre alle 12:00';
        } else if (currentMinutes >= lunchClose && currentMinutes < dinnerOpen) {
          nextAction = 'Chiuso · Riapre alle 18:00';
        } else {
          nextAction = 'Chiuso · Apre martedì alle 12:00'; // Monday is closed
        }
      } else {
        // Tuesday - Friday
        const lunchOpen = 12 * 60;
        const lunchClose = 14 * 60 + 30; // 14:30
        const dinnerOpen = 18 * 60; // 18:00
        const dinnerClose = 23 * 60 + 30; // 23:30

        if (currentMinutes >= lunchOpen && currentMinutes < lunchClose) {
          open = true;
          nextAction = 'Aperto · Chiude alle 14:30';
        } else if (currentMinutes >= dinnerOpen && currentMinutes < dinnerClose) {
          open = true;
          nextAction = 'Aperto · Chiude alle 23:30';
        } else if (currentMinutes < lunchOpen) {
          nextAction = 'Chiuso · Apre alle 12:00';
        } else if (currentMinutes >= lunchClose && currentMinutes < dinnerOpen) {
          nextAction = 'Chiuso · Riapre alle 18:00';
        } else {
          nextAction = `Chiuso · Apre domani alle 12:00`;
        }
      }

      setIsOpenNow(open);
      setOpeningStatusStr(nextAction);
    };

    checkOpenState();
    // Re-check periodically every minute
    const interval = setInterval(checkOpenState, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="contatti" className="py-24 bg-brand-purewhite relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-brand-graylight text-brand-black font-extrabold tracking-widest text-[10px] uppercase px-3.5 py-1.5 rounded border border-brand-graylight mb-3">
            <MapPin size={12} className="text-brand-slate" />
            <span>Ti Aspettiamo a Cremona</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-brand-black tracking-tight">
            Vieni a Trovarci
          </h2>
          <div className="w-16 h-0.5 bg-brand-black mx-auto my-4" />
          <p className="text-brand-slate text-sm md:text-base">
            Osteria Vecchia Del Quinto si trova a pochi passi dal centro storico di Cremona, sommersa in una strada intima ricca di fascino locale.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Panel: Contact Info Card (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Contact details blocks */}
            <div className="bg-brand-graybg p-8 rounded border border-brand-graylight text-left space-y-6">
              
              <div className="flex items-center gap-3.5 border-b border-brand-graylight pb-5">
                <div className="w-11 h-11 bg-brand-black text-brand-purewhite rounded flex items-center justify-center shadow-sm">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-black text-brand-black text-lg">Indirizzo</h4>
                  <p className="text-sm text-brand-slate font-medium mt-0.5">{RESTAURANT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 border-b border-brand-graylight pb-5">
                <div className="w-11 h-11 bg-brand-black text-brand-purewhite rounded flex items-center justify-center shadow-sm">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-black text-brand-black text-lg">Telefono</h4>
                  <a
                    href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-sm text-brand-black font-extrabold hover:underline transition-colors mt-0.5 block"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 border-b border-brand-graylight pb-5">
                <div className="w-11 h-11 bg-brand-black text-brand-purewhite rounded flex items-center justify-center shadow-sm">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-black text-brand-black text-lg">Email</h4>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="text-sm text-brand-black font-extrabold hover:underline transition-colors mt-0.5 block"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>

              {/* Dynamic open/close banner */}
              <div className="p-4 rounded flex items-center justify-between gap-4 border bg-brand-purewhite shadow-sm border-brand-graylight">
                <div className="flex items-center gap-3">
                  <span className={`relative flex h-3.5 w-3.5`}>
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      isOpenNow ? 'bg-emerald-400' : 'bg-red-400'
                    }`} />
                    <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${
                      isOpenNow ? 'bg-emerald-500' : 'bg-red-500'
                    }`} />
                  </span>
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-serif font-bold tracking-widest text-[#8e8e93]">Stato Attuale</span>
                    <p className="text-sm font-black text-brand-black leading-snug">{openingStatusStr}</p>
                  </div>
                </div>
                
                <a
                  href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, '')}`}
                  className="bg-brand-graylight hover:bg-[#8e8e93]/10 text-brand-black font-bold p-2.5 rounded transition-all"
                  title="Chiama ora"
                >
                  <Phone size={15} />
                </a>
              </div>

            </div>

            {/* Timetable / Opening Hours visual component */}
            <div className="bg-brand-purewhite p-8 rounded border border-brand-graylight shadow-sm text-left">
              <h4 className="font-serif font-black text-brand-black text-lg border-b border-brand-graylight pb-3 mb-4 flex items-center gap-2">
                <Clock size={18} className="text-brand-muted" /> Orari di Apertura
              </h4>
              
              <div className="space-y-2.5 text-xs sm:text-sm">
                {OPENING_HOURS.map((oh) => {
                  // highlight today in our list
                  const now = new Date();
                  const currentDayIdx = now.getDay();
                  const dayMap: { [key: number]: string } = {
                    0: 'Domenica', 1: 'Lunedì', 2: 'Martedì', 3: 'Mercoledì', 4: 'Giovedì', 5: 'Venerdì', 6: 'Sabato'
                  };
                  const isToday = oh.day === dayMap[currentDayIdx];

                  return (
                    <div
                      key={oh.day}
                      className={`flex justify-between items-center py-1.5 px-2 rounded transition-colors ${
                        isToday
                          ? 'bg-brand-graylight border border-brand-graylight font-semibold text-brand-black'
                          : 'text-brand-slate'
                      }`}
                    >
                      <span>{oh.day}</span>
                      <span className={`font-mono text-xs ${isToday ? 'text-brand-black font-extrabold' : 'text-brand-slate'}`}>
                        {oh.hours}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Panel: Interactive Embedded Google Map (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="bg-brand-purewhite rounded shadow-sm border border-brand-graylight overflow-hidden relative group h-full flex flex-col justify-between">
              
              {/* Map Embed Iframe */}
              <div className="w-full flex-1 min-h-[350px] relative">
                <iframe
                  src={RESTAURANT_INFO.googleMapsEmbed}
                  className="w-full h-full border-0 absolute inset-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Osteria Vecchia Del Quinto Mappa Google Maps"
                />
              </div>

              {/* Bottom Address HUD & directions panel */}
              <div className="p-6 bg-brand-graybg border-t border-brand-graylight flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Star size={14} className="text-brand-black fill-brand-black" />
                    <span className="text-xs font-bold text-brand-black">{RESTAURANT_INFO.avgRating} su Google Maps</span>
                  </div>
                  <p className="text-sm font-black text-brand-black font-serif">Osteria Vecchia Del Quinto</p>
                  <p className="text-xs text-brand-slate">{RESTAURANT_INFO.address}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://maps.google.com/?q=Osteria+Vecchia+Del+Quinto+Cremona"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-black hover:bg-brand-charcoal text-brand-purewhite text-xs font-bold uppercase tracking-widest px-4.5 py-2.5 rounded transition-all duration-300 flex items-center gap-1.5 hover:shadow-sm cursor-pointer"
                  >
                    <Navigation size={14} />
                    <span>Ottieni Indicazioni</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
