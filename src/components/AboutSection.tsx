/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ChefHat, Heart, ShieldCheck, Award } from 'lucide-react';

export default function AboutSection() {
  const values = [
    {
      icon: <ChefHat size={20} className="text-brand-black" />,
      title: 'Mani in Pasta',
      description: 'L’impasto è sacro. Uova freschissime biologiche, farine locali macinate a pietra e tanta pazienza per creare una pasta ruvida che accoglie magnificamente i sughi.'
    },
    {
      icon: <Heart size={20} className="text-brand-black" />,
      title: 'Accoglienza Familiare',
      description: 'Nessun formalismo noioso. Da noi sei a casa. Il nostro personale è sempre pronto ad accoglierti con un sorriso, un consiglio e magari un cicchetto di buon passito alla fine.'
    },
    {
      icon: <Award size={20} className="text-brand-black" />,
      title: 'Salumi IGP e Tradizione',
      description: 'Prediligiamo i piccoli artigiani del territorio cremonese e piacentino per i nostri salumi e mostarde artigianali, garantendo l’autenticità pura di ogni boccone.'
    }
  ];

  return (
    <section id="chi-siamo" className="py-24 bg-brand-purewhite relative overflow-hidden">
      {/* Visual flourishes */}
      <div className="absolute right-0 top-1/4 w-80 h-80 rounded-full bg-brand-graylight/30 blur-3xl pointer-events-none" />
      <div className="absolute -left-16 bottom-16 w-64 h-64 rounded-full bg-brand-graylight/10 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Gorgeous Chef Photo Layout */}
          <div className="grid grid-cols-2 gap-4 relative">
            
            {/* Background design accents */}
            <div className="absolute inset-x-8 inset-y-12 border-2 border-dashed border-brand-graylight rounded pointer-events-none -z-10" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="aspect-3/4 rounded overflow-hidden shadow-sm border border-brand-graylight transform hover:rotate-1 transition-transform duration-300">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600"
                  alt="Il nostro Chef in cucina"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded overflow-hidden shadow-sm border border-brand-graylight transform hover:-rotate-1 transition-transform duration-300">
                <img
                  src="https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=600"
                  alt="Particolare atmosfera dei tavoli"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 pt-8"
            >
              <div className="aspect-square rounded overflow-hidden shadow-sm border border-brand-graylight transform hover:-rotate-2 transition-transform duration-300">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600"
                  alt="L'intimità della nostra osteria"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-3/4 rounded overflow-hidden shadow-sm border border-brand-graylight transform hover:rotate-2 transition-transform duration-300">
                <img
                  src="https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600"
                  alt="Preparazione ravioli"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Right Column - Authentic Storytelling */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-left"
          >
            <div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-brand-slate block mb-2">
                Un&apos;Osteria di Altri Tempi
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-brand-black tracking-tight leading-none mb-4">
                La Nostra Storia
              </h2>
              <div className="w-16 h-0.5 bg-brand-black mb-6" />
            </div>

            <div className="space-y-4 text-brand-slate leading-relaxed text-sm sm:text-base">
              <p>
                L&apos;<strong className="text-brand-black font-semibold">Osteria Vecchia Del Quinto</strong> non è semplicemente un restaurante, è un viaggio nel tempo. Nata come locanda di posta lungo la strada che costeggia il Po, conserva ancora oggi la sobria facciata che racconta secoli di ospitalità. Un guscio modesto che, una volta varcato, rivela un microcosmo caldo, rilassante e magico.
              </p>
              <p>
                Qui le redini sono saldamente guidate dalla dedizione della nostra famiglia, custode appassionata delle ricette della nonna. Il menù non è un foglio immutabile stampato a macchina, ma varia quasi quotidianamente seguendo la stagionalità dell&apos;orto e la freschezza degli acquisti mattutini.
              </p>
              <p className="italic border-l-4 border-brand-black pl-4 text-brand-slate font-serif">
                &quot;Abbiate il coraggio di entrare e la nostra cucina vi sorprenderà con piatti semplici, saporiti e un calore umano che ormai si sperimenta raramente.&quot;
              </p>
            </div>

            {/* Core Values Rows */}
            <div className="pt-6 space-y-6">
              <h3 className="font-serif font-bold text-lg text-brand-black border-b border-brand-graylight pb-2">I Nostri Pilastri</h3>
              <div className="grid grid-cols-1 gap-6">
                {values.map((v, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-11 h-11 bg-brand-graylight rounded flex items-center justify-center border border-brand-graylight shadow-sm">
                      {v.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-black text-sm sm:text-base">{v.title}</h4>
                      <p className="text-brand-slate text-xs sm:text-sm mt-0.5 leading-relaxed">{v.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
