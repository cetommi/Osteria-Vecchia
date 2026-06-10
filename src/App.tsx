/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import BookingSection from './components/BookingSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PromoBanner from './components/PromoBanner';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, MessageSquare, Heart, Star, StarOff, ChefHat } from 'lucide-react';
import { REVIEWS } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Unified Section navigation with layout offset adjustment
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of the sticky header
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Set up intersection observer to detect active section dynamically on scroll
  useEffect(() => {
    const listSections = ['home', 'menu', 'chi-siamo', 'prenota', 'contatti'];
    const observers: IntersectionObserver[] = [];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // focused viewport zone
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    listSections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-brand-purewhite selection:bg-brand-graylight selection:text-brand-black overflow-x-hidden antialiased">
      {/* Interactive, dismissible promotion top alerts */}
      <PromoBanner />

      {/* Structured Nav Header */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Sections Wrapper */}
      <main className="relative">
        <HomeSection onNavigate={handleNavigate} />
        
        <MenuSection />
        
        <AboutSection />
        
        {/* REVIEWS GRID: Centered between About and Prenota with clean monochrome look */}
        <section className="py-20 bg-brand-charcoal text-brand-purewhite relative overflow-hidden">
          {/* Subtle decoration textures */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-brand-slate/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-brand-slate/5 blur-3xl pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            {/* Header reviews */}
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-1.5 bg-brand-darkgray text-brand-graylight font-bold tracking-widest text-[10px] uppercase px-3.5 py-1.5 rounded border border-brand-slate">
                <MessageSquare size={12} className="text-brand-muted" />
                <span>Cosa dicono i nostri ospiti</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-brand-purewhite">
                L&apos;Esperienza dei Clienti
              </h2>
              <div className="w-12 h-0.5 bg-brand-muted mx-auto mt-4" />
            </div>

            {/* Testimonials Bento Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {REVIEWS.map((rev) => (
                <div
                  id={`review-item-${rev.id}`}
                  key={rev.id}
                  className="bg-brand-darkgray/30 border border-brand-darkgray p-6 rounded text-left flex flex-col justify-between hover:border-brand-slate transition-colors duration-300 shadow-sm"
                >
                  <div className="space-y-4">
                    {/* Stars */}
                    <div className="flex gap-0.5 text-brand-purewhite">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    {/* Text snippet */}
                    <p className="text-xs sm:text-sm text-brand-graylight/90 leading-relaxed font-sans italic">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>

                  {/* Profile info */}
                  <div className="flex items-center gap-3 pt-5 mt-5 border-t border-brand-darkgray">
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover border border-brand-slate shadow-inner"
                    />
                    <div>
                      <h4 className="font-bold text-brand-purewhite text-xs sm:text-sm">{rev.author}</h4>
                      <p className="text-[10px] text-brand-muted font-medium tracking-widest uppercase">{rev.role || 'Ospite'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA directly matching google locations */}
            <div className="mt-12 text-center">
              <a
                href="https://google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8e8e93] hover:text-white transition-colors hover:underline animate-fade"
              >
                <span>Leggi tutte le 364 recensioni su Google Maps</span>
                <ArrowRight size={14} />
              </a>
            </div>

          </div>
        </section>

        <BookingSection />
        
        <ContactSection />
      </main>

      {/* Styled Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
