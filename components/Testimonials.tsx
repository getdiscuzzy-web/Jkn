import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-stone-900">Loved by locals</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 relative">
              <Quote className="absolute top-6 left-6 w-8 h-8 text-orange-100 fill-current" />
              <p className="text-stone-600 italic mb-6 relative z-10 pt-4">"{t.text}"</p>
              <div className="flex items-center gap-3 border-t border-stone-100 pt-4">
                 <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center text-xs font-bold text-stone-500">
                   {t.author.charAt(0)}
                 </div>
                 <div>
                   <p className="text-sm font-bold text-stone-900">{t.author}</p>
                   <p className="text-xs text-yeti-saffron uppercase font-semibold">{t.source}</p>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Press Strip */}
        <div className="mt-16 border-t border-stone-200 pt-10 text-center">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-6">As seen in</p>
          <div className="flex justify-center gap-8 md:gap-16 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             <span className="text-xl font-serif font-bold text-stone-800">Zomato</span>
             <span className="text-xl font-serif font-bold text-stone-800">Outlook Traveller</span>
             <span className="text-xl font-serif font-bold text-stone-800">Economic Times</span>
          </div>
        </div>
      </div>
    </section>
  );
};