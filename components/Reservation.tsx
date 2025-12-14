import React, { useState } from 'react';
import { Calendar, Users, Clock, CheckCircle } from 'lucide-react';
import { PHONE_DISPLAY } from '../constants';

export const Reservation: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="reservation" className="py-24 bg-yeti-umber text-white relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Left: Offer & Context */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-serif font-bold mb-6">Reserve your table</h2>
            <p className="text-orange-100 text-lg mb-8 leading-relaxed">
              Yeti GK-2 is perfect for intimate dinners and family gatherings. 
              We recommend booking in advance for weekends.
            </p>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-lg mb-8">
              <span className="bg-yeti-saffron text-xs font-bold px-2 py-1 rounded text-white uppercase mb-2 inline-block">Weekend Special</span>
              <h3 className="text-xl font-bold mb-1">Chef’s Momo Platter for Two</h3>
              <p className="text-sm text-orange-100">Reserve for Friday or Saturday night and ask your server for the off-menu tasting platter.</p>
            </div>

            <div className="flex items-center gap-4 text-orange-100">
               <div className="w-12 h-12 rounded-full border border-orange-200/30 flex items-center justify-center">
                 <Clock className="w-5 h-5" />
               </div>
               <div>
                 <p className="text-xs uppercase tracking-wider opacity-70">Opening Hours</p>
                 <p className="font-semibold">Mon-Sun: 12:00 PM – 11:00 PM</p>
               </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:w-1/2 w-full bg-white text-stone-900 p-8 rounded-xl shadow-2xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-bold mb-6 font-serif text-yeti-umber">Table Details</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase text-stone-500">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
                      <input type="date" required className="w-full bg-stone-50 border border-stone-200 rounded p-2.5 pl-10 focus:ring-2 focus:ring-yeti-saffron outline-none" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase text-stone-500">Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
                      <select className="w-full bg-stone-50 border border-stone-200 rounded p-2.5 pl-10 focus:ring-2 focus:ring-yeti-saffron outline-none">
                        <option>12:00 PM</option>
                        <option>1:00 PM</option>
                        <option>7:00 PM</option>
                        <option>8:00 PM</option>
                        <option>9:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold uppercase text-stone-500">Guests</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
                      <select className="w-full bg-stone-50 border border-stone-200 rounded p-2.5 pl-10 focus:ring-2 focus:ring-yeti-saffron outline-none">
                        <option>2 People</option>
                        <option>3 People</option>
                        <option>4 People</option>
                        <option>5+ People</option>
                      </select>
                    </div>
                </div>

                <div className="space-y-1 pt-2">
                   <label className="text-xs font-bold uppercase text-stone-500">Contact</label>
                   <input type="tel" placeholder="Phone Number" required className="w-full bg-stone-50 border border-stone-200 rounded p-3 focus:ring-2 focus:ring-yeti-saffron outline-none" />
                </div>
                
                <div className="space-y-1">
                   <input type="text" placeholder="Name" required className="w-full bg-stone-50 border border-stone-200 rounded p-3 focus:ring-2 focus:ring-yeti-saffron outline-none" />
                </div>

                <button type="submit" className="w-full bg-yeti-saffron text-white font-bold py-4 rounded hover:bg-orange-800 transition-colors shadow-lg mt-4">
                  Confirm Reservation
                </button>
                
                <p className="text-center text-xs text-stone-400 mt-4">
                  Prefer to call? <a href={`tel:${PHONE_DISPLAY}`} className="text-yeti-umber underline font-bold">{PHONE_DISPLAY}</a>
                </p>
              </form>
            ) : (
              <div className="text-center py-16 px-4">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-yeti-umber mb-2">Request Received!</h3>
                <p className="text-stone-600 mb-6">
                  We have received your request. Our team will call you shortly on your provided number to confirm availability.
                </p>
                <button onClick={() => setSubmitted(false)} className="text-sm font-bold text-stone-400 hover:text-stone-600 underline">
                  Make another booking
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};