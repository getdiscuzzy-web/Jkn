import React from 'react';
import { Phone, CalendarCheck } from 'lucide-react';
import { PHONE_NUMBER } from '../constants';

export const StickyMobileCTA: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-stone-900 border-t border-stone-700 p-3 md:hidden shadow-lg shadow-black">
      <div className="flex gap-3 justify-between items-center">
        <a 
          href={`tel:${PHONE_NUMBER.replace(/\D/g,'')}`}
          className="flex-1 flex items-center justify-center gap-2 bg-stone-700 text-white py-3 rounded-md font-medium active:bg-stone-600 transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span>Call</span>
        </a>
        <a 
          href="#reservation"
          className="flex-[2] flex items-center justify-center gap-2 bg-yeti-saffron text-white py-3 rounded-md font-bold shadow-md active:bg-orange-800 transition-colors"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>Book a Table</span>
        </a>
      </div>
    </div>
  );
};