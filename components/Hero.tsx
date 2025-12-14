import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/thukpa/1920/1080" 
          alt="Steaming bowl of Thukpa" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-stone-900/90 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-bold leading-tight mb-6 drop-shadow-xl">
          Himalayan flavours, <br/>
          <span className="text-yeti-saffron italic">heart-warmed.</span>
        </h1>
        
        <p className="text-stone-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Authentic Nepali, Tibetan & Bhutanese dishes — momos, thukpa and thakali thalis, crafted with recipes from the hills right here in GK-2.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#reservation" 
            className="w-full sm:w-auto px-8 py-4 bg-yeti-saffron hover:bg-orange-800 text-white font-bold rounded shadow-lg hover:shadow-orange-900/50 transition-all flex items-center justify-center gap-2"
          >
            Book a Table
            <ArrowRight className="w-5 h-5" />
          </a>
          <a 
            href="#order" 
            className="w-full sm:w-auto px-8 py-4 bg-stone-100 hover:bg-white text-stone-900 font-bold rounded shadow-lg transition-all"
          >
            Order Online
          </a>
        </div>

        <div className="mt-8 text-stone-400 text-sm md:text-base flex flex-col items-center gap-1">
          <p>M-5, 2nd Floor, M Block Market, Greater Kailash-2</p>
          <p className="font-semibold text-stone-300">Call: +91-92114-81648</p>
        </div>
      </div>
    </section>
  );
};