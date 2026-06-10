/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking } from '../types';
import { Calendar, Users, Clock, CheckCircle, Trash2, Shield, PhoneCall, Gift, AlertCircle, RefreshCw } from 'lucide-react';

export default function BookingSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState<number>(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [requests, setRequests] = useState('');
  
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const [activeTab, setActiveTab] = useState<'form' | 'mie-prenotazioni'>('form');

  // Load existing bookings on mount
  useEffect(() => {
    const saved = localStorage.getItem('ovq_restaurant_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse bookings', e);
      }
    }
    
    // Set default tomorrow date as minimum limit for reservations
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setDate(`${yyyy}-${mm}-${dd}`);
    setTime('20:00');
  }, []);

  // Save bookings helper
  const saveBookings = (updated: Booking[]) => {
    setBookings(updated);
    localStorage.setItem('ovq_restaurant_bookings', JSON.stringify(updated));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date || !time) return;

    setIsLoading(true);

    // Simulate short network check-in for professional appeal
    setTimeout(() => {
      const newBooking: Booking = {
        id: `OVQ-${Math.floor(1000 + Math.random() * 9000)}`,
        name,
        email,
        phone,
        guests,
        date,
        time,
        specialRequests: requests,
        status: 'confermato',
        createdAt: new Date().toISOString()
      };

      const updated = [newBooking, ...bookings];
      saveBookings(updated);
      setSuccessBooking(newBooking);
      setIsLoading(false);

      // Reset form variables
      setName('');
      setEmail('');
      setPhone('');
      setGuests(2);
      setRequests('');
    }, 1200);
  };

  const handleCancelBooking = (id: string) => {
    if (window.confirm('Sei sicuro di voler annullare questa prenotazione?')) {
      const updated = bookings.map(b => b.id === id ? { ...b, status: 'annullato' as const } : b);
      saveBookings(updated);
    }
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    saveBookings(updated);
  };

  // Standard Italian hour slots
  const timeSlots = [
    '12:00', '12:30', '13:00', '13:30', '14:00',
    '18:30', '19:00', '19:30', '20:00', '20:35', '21:00', '21:30', '22:00'
  ];

  return (
    <section id="prenota" className="py-24 bg-brand-purewhite relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-brand-graylight text-brand-black font-extrabold tracking-widest text-[10px] uppercase px-3.5 py-1.5 rounded border border-brand-graylight mb-3">
            <Clock size={12} className="text-brand-slate" />
            <span>Risparmia Tempo - Prenota Online</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-brand-black tracking-tight">
            Prenota un Tavolo
          </h2>
          <div className="w-16 h-0.5 bg-brand-black mx-auto my-4" />
          <p className="text-brand-slate text-sm md:text-base">
            Assicurati un posto nella caratteristica atmosfera dell&apos;Osteria Vecchia Del Quinto. La prenotazione online è immediata e sempre gratuita.
          </p>
        </div>

        {/* Local Booking Navigation Tabs */}
        <div className="flex justify-center mb-8 border-b border-brand-graylight">
          <button
            onClick={() => { setActiveTab('form'); setSuccessBooking(null); }}
            className={`px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-widest border-b-2 transition-all cursor-pointer ${
              activeTab === 'form'
                ? 'border-brand-black text-brand-black'
                : 'border-transparent text-brand-muted hover:text-brand-black'
            }`}
          >
            Nuova Prenotazione
          </button>
          <button
            onClick={() => setActiveTab('mie-prenotazioni')}
            className={`px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-widest border-b-2 transition-all relative cursor-pointer ${
              activeTab === 'mie-prenotazioni'
                ? 'border-brand-black text-brand-black'
                : 'border-transparent text-brand-muted hover:text-brand-black'
            }`}
          >
            I Miei Tavoli
            {bookings.filter(b => b.status === 'confermato').length > 0 && (
              <span className="absolute -top-1 -right-2 w-5 h-5 bg-brand-black text-brand-purewhite text-[10px] rounded-full flex items-center justify-center font-bold">
                {bookings.filter(b => b.status === 'confermato').length}
              </span>
            )}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'form' ? (
            
            // SHOW RESERVATION FORM OR SUCCESS MESSAGE
            <motion.div
              key="form-container"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              
              {/* Left Form (2 Columns span) */}
              <div className="md:col-span-2">
                <AnimatePresence mode="wait">
                  {successBooking ? (
                    
                    // IF BOOKING WAS SUCCESSFUL
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-brand-purewhite p-8 rounded shadow-sm border border-brand-graylight text-left space-y-6"
                    >
                      <div className="flex items-center gap-4 border-b border-brand-graylight pb-5">
                        <div className="w-12 h-12 bg-brand-graylight text-brand-black rounded-full flex justify-center items-center">
                          <CheckCircle size={24} />
                        </div>
                        <div>
                          <h3 className="font-serif font-bold text-xl text-brand-black">Prenotazione Confermata!</h3>
                          <p className="text-xs text-brand-muted">Codice Tavolo: <strong className="text-brand-black">{successBooking.id}</strong></p>
                        </div>
                      </div>

                      <div className="bg-brand-graybg p-5 rounded border border-brand-graylight grid grid-cols-2 gap-4 text-xs sm:text-sm">
                        <div>
                          <span className="block text-brand-muted text-[9px] uppercase font-bold tracking-widest mb-0.5">Ospite principale</span>
                          <span className="font-semibold text-brand-black">{successBooking.name}</span>
                        </div>
                        <div>
                          <span className="block text-brand-muted text-[9px] uppercase font-bold tracking-widest mb-0.5">Numero persone</span>
                          <span className="font-semibold text-brand-black">{successBooking.guests} {successBooking.guests === 1 ? 'Persona' : 'Persone'}</span>
                        </div>
                        <div>
                          <span className="block text-brand-muted text-[9px] uppercase font-bold tracking-widest mb-0.5">Data del pranzo/cena</span>
                          <span className="font-semibold text-brand-black text-xs sm:text-sm">
                            {new Date(successBooking.date).toLocaleDateString('it-IT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                          </span>
                        </div>
                        <div>
                          <span className="block text-brand-muted text-[9px] uppercase font-bold tracking-widest mb-0.5">Orario concordato</span>
                          <span className="font-semibold text-brand-black">{successBooking.time}</span>
                        </div>
                        {successBooking.specialRequests && (
                          <div className="col-span-2 pt-2 border-t border-brand-graylight">
                            <span className="block text-brand-muted text-[9px] uppercase font-bold tracking-widest mb-0.5">Note/Richieste</span>
                            <span className="text-brand-slate italic">&ldquo;{successBooking.specialRequests}&rdquo;</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-4">
                        <p className="text-xs text-brand-slate leading-relaxed bg-brand-graybg p-4 rounded border border-brand-graylight">
                          Abbiamo salvato questo tavolo a tuo nome. Ti abbiamo inviato un riscontro all&apos;indirizzo <strong className="font-semibold">{successBooking.email}</strong>. 
                          Se i tuoi piani cambiano, puoi annullare o modificare gratuitamente la tua prenotazione dalla sezione <strong>&ldquo;I Miei Tavoli&rdquo;</strong> qui in alto.
                        </p>

                        <div className="flex gap-4">
                          <button
                            onClick={() => setSuccessBooking(null)}
                            className="bg-brand-black hover:bg-brand-charcoal text-brand-purewhite font-bold text-xs uppercase tracking-widest px-6 py-3 rounded transition-all cursor-pointer"
                          >
                            Prenota un altro tavolo
                          </button>
                          <button
                            onClick={() => setActiveTab('mie-prenotazioni')}
                            className="bg-brand-graylight hover:bg-brand-graylight/70 text-brand-black font-bold text-xs uppercase tracking-widest px-6 py-3 rounded transition-all cursor-pointer"
                          >
                            Vedi prenotazioni
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    
                    // FORM INTERFACE
                    <form onSubmit={handleSubmit} className="bg-brand-purewhite p-6 sm:p-8 rounded shadow-sm border border-brand-graylight text-left space-y-6">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <label htmlFor="input-name" className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-black mb-1.5">
                            Nome Completo *
                          </label>
                          <input
                            id="input-name"
                            type="text"
                            required
                            placeholder="es. Marco Rossi"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-brand-graybg border border-brand-graylight rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-black focus:bg-brand-purewhite transition-all text-brand-black font-medium"
                          />
                        </div>

                        {/* Phone */}
                        <div>
                          <label htmlFor="input-phone" className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-black mb-1.5">
                            Numero di Telefono *
                          </label>
                          <input
                            id="input-phone"
                            type="tel"
                            required
                            placeholder="es. 347 1234567"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-brand-graybg border border-brand-graylight rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-black focus:bg-brand-purewhite transition-all text-brand-black font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Date */}
                        <div className="sm:col-span-1">
                          <label htmlFor="input-date" className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-black mb-1.5 flex items-center gap-1.5">
                            <Calendar size={13} className="text-brand-slate" />
                            Data *
                          </label>
                          <input
                            id="input-date"
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full bg-brand-graybg border border-brand-graylight rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-black focus:bg-brand-purewhite transition-all text-brand-black font-medium"
                          />
                        </div>

                        {/* Time Slots */}
                        <div>
                          <label htmlFor="input-time" className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-black mb-1.5 flex items-center gap-1.5">
                            <Clock size={13} className="text-brand-slate" />
                            Ora *
                          </label>
                          <select
                            id="input-time"
                            required
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full bg-brand-graybg border border-brand-graylight rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-black focus:bg-brand-purewhite transition-all text-brand-black font-medium appearance-none"
                          >
                            {timeSlots.map(slot => (
                              <option key={slot} value={slot}>{slot}</option>
                            ))}
                          </select>
                        </div>

                        {/* Number of Guests */}
                        <div>
                          <label htmlFor="input-guests" className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-black mb-1.5 flex items-center gap-1.5">
                            <Users size={13} className="text-brand-slate" />
                            Coperti *
                          </label>
                          <select
                            id="input-guests"
                            required
                            value={guests}
                            onChange={(e) => setGuests(Number(e.target.value))}
                            className="w-full bg-brand-graybg border border-brand-graylight rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-black focus:bg-brand-purewhite transition-all text-brand-black font-medium"
                          >
                            {[...Array(10)].map((_, i) => (
                              <option key={i + 1} value={i + 1}>
                                {i + 1} {i + 1 === 1 ? 'Coperto/Persona' : 'Coperti/Persone'}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="input-email" className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-black mb-1.5">
                          Indirizzo Email *
                        </label>
                        <input
                           id="input-email"
                           type="email"
                           required
                           placeholder="es. rossi@email.it"
                           value={email}
                           onChange={(e) => setEmail(e.target.value)}
                           className="w-full bg-brand-graybg border border-brand-graylight rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-black focus:bg-brand-purewhite transition-all text-brand-black font-medium"
                        />
                      </div>

                      {/* Special Requests */}
                      <div>
                        <label htmlFor="input-requests" className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-black mb-1.5">
                          Note o Richieste Speciali
                        </label>
                        <textarea
                          id="input-requests"
                          rows={3}
                          placeholder="Allergie alimentari, preferenza di tavolo interno/esterno, seggioloni per bambini..."
                          value={requests}
                          onChange={(e) => setRequests(e.target.value)}
                          className="w-full bg-brand-graybg border border-brand-graylight rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-black focus:bg-brand-purewhite transition-all text-brand-black font-medium"
                        />
                      </div>

                      {/* CTA Submit Button with micro-loading status */}
                      <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full bg-brand-black hover:bg-brand-charcoal disabled:bg-brand-graylight text-brand-purewhite font-bold uppercase tracking-widest text-xs py-4 rounded shadow transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                          isLoading ? 'cursor-not-allowed' : 'hover:-translate-y-0.5'
                        }`}
                      >
                        {isLoading ? (
                          <>
                            <RefreshCw className="animate-spin text-brand-purewhite" size={16} />
                            <span>Inoltro in corso...</span>
                          </>
                        ) : (
                          <span>Invia e Conferma Prenotazione</span>
                        )}
                      </button>

                    </form>
                  )}
                </AnimatePresence>
              </div>

              {/* Information Sidebar (1 Column Span) */}
              <div className="space-y-6 text-left">
                
                {/* Visual quote promo card */}
                <div className="bg-brand-charcoal text-brand-purewhite p-6 rounded border border-brand-darkgray relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none transform translate-y-4 translate-x-4">
                    <Gift size={120} className="text-brand-purewhite" />
                  </div>
                  <h4 className="font-serif font-black text-base text-brand-purewhite flex items-center gap-2">
                    <Gift size={18} className="text-brand-muted" /> Omaggio Web
                  </h4>
                  <p className="text-xs text-brand-graylight leading-relaxed mt-2">
                    Effettua una prenotazione online questa settimana e avrai un <strong className="text-white">dolce artigianale della Sbrisolona</strong> in omaggio offerto dalla nostra cucina!
                  </p>
                </div>

                {/* Info Card */}
                <div className="bg-brand-purewhite p-6 rounded shadow-sm border border-brand-graylight space-y-4 text-xs sm:text-sm">
                  <h4 className="font-serif font-bold text-brand-black border-b border-brand-graylight pb-2">Informazioni Importanti</h4>
                  
                  <ul className="space-y-3.5 text-brand-slate">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-brand-black rounded-full mt-1.5 flex-shrink-0" />
                      <span><strong>Conferma immediata:</strong> Non devi attendere risposte, il tavolo viene bloccato istantaneamente sul nostro portale.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-brand-black rounded-full mt-1.5 flex-shrink-0" />
                      <span><strong>Ritardo:</strong> Il tavolo rimarrà riservato a tuo nome per una tolleranza massima di 20 minuti dall&apos;orario inserito.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-brand-black rounded-full mt-1.5 flex-shrink-0" />
                      <span><strong>Gruppi numerosi:</strong> Per tavolate superiori a 10 persone, ti preghiamo di telefonarci direttamente al <strong className="text-brand-black">338 990 4814</strong>.</span>
                    </li>
                  </ul>
                </div>

                {/* Direct calling support card */}
                <div className="bg-brand-graybg p-5 rounded border border-brand-graylight flex items-center gap-3">
                  <div className="p-2.5 bg-brand-purewhite text-brand-black rounded border border-brand-graylight shadow-sm">
                    <PhoneCall size={16} />
                  </div>
                  <div>
                    <h5 className="font-bold text-[9px] uppercase tracking-widest text-[#8e8e93]">Supporto Diretto</h5>
                    <p className="text-xs text-brand-slate mt-0.5">Problemi nella prenotazione? Chiamaci subito: <strong className="text-brand-black">338 990 4814</strong></p>
                  </div>
                </div>

              </div>

            </motion.div>
          ) : (
            
            // "I MIEI TAVOLI" VIEW - LOCAL PERSISTENCE STORAGE CONTROLLER
            <motion.div
              key="bookings-list"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-brand-purewhite p-6 sm:p-8 rounded shadow-sm border border-brand-graylight text-left min-h-[300px]"
            >
              <div className="flex items-center justify-between border-b border-brand-graylight pb-4 mb-6">
                <h3 className="font-serif font-bold text-lg text-brand-black">Riepilogo dei tuoi Tavoli Riservati</h3>
                <span className="text-xs text-brand-muted">I dati sono memorizzati in locale in questo browser</span>
              </div>

              {bookings.length === 0 ? (
                <div className="py-16 text-center space-y-4 max-w-sm mx-auto">
                  <div className="w-14 h-14 bg-brand-graylight text-brand-muted rounded-full flex justify-center items-center mx-auto">
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-brand-black text-base">Ancora nessuna prenotazione</h4>
                    <p className="text-xs text-brand-muted mt-1">Non hai effettuato nessuna prenotazione tavoli di recente in questa sessione browser.</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('form')}
                    className="bg-brand-black hover:bg-brand-charcoal text-brand-purewhite text-xs uppercase font-bold tracking-widest px-5 py-2.5 rounded transition-all cursor-pointer"
                  >
                    Riserva un Tavolo Ora
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className={`p-5 rounded border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                        b.status === 'annullato'
                          ? 'bg-brand-graybg opacity-60 border-brand-graylight'
                          : 'bg-brand-purewhite border-brand-graylight hover:border-brand-slate hover:shadow-sm'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2.5">
                          <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                            b.status === 'confermato'
                              ? 'bg-brand-graylight text-brand-black border border-brand-graylight'
                              : 'bg-red-50 text-red-700'
                          }`}>
                            {b.status === 'confermato' ? 'Confermato' : 'Annullato'}
                          </span>
                          <span className="text-xs text-brand-slate">ID: <strong className="text-brand-black">{b.id}</strong></span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-1 text-xs">
                          <div>
                            <span className="text-brand-muted block text-[8px] uppercase font-bold tracking-widest">Ospite</span>
                            <span className="font-semibold text-brand-black">{b.name}</span>
                          </div>
                          <div>
                            <span className="text-brand-muted block text-[8px] uppercase font-bold tracking-widest">Coperti</span>
                            <span className="font-semibold text-brand-black">{b.guests} Persone</span>
                          </div>
                          <div>
                            <span className="text-brand-muted block text-[8px] uppercase font-bold tracking-widest">Data</span>
                            <span className="font-semibold text-brand-black">{new Date(b.date).toLocaleDateString('it-IT')}</span>
                          </div>
                          <div>
                            <span className="text-brand-muted block text-[8px] uppercase font-bold tracking-widest">Orario</span>
                            <span className="font-semibold text-brand-black">{b.time}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 md:self-center">
                        {b.status === 'confermato' ? (
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="bg-brand-graylight hover:bg-brand-graylight/70 text-brand-black text-xs font-bold uppercase tracking-widest px-4 py-2 rounded transition-colors cursor-pointer flex items-center gap-1.5"
                          >
                            <AlertCircle size={14} />
                            Annulla
                          </button>
                        ) : (
                          <button
                            onClick={() => handleDeleteBooking(b.id)}
                            className="bg-brand-graylight hover:bg-[#8e8e93]/10 text-brand-muted text-xs font-bold uppercase tracking-widest p-2 rounded transition-colors cursor-pointer"
                            title="Elimina dallo storico"
                            aria-label={`Elimina prenotazione ${b.id} dallo storico`}
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
