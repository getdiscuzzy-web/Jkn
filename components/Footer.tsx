import React from 'react';
import { Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import { ADDRESS, PHONE_DISPLAY, MENU_LINK } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">YETI</h3>
            <p className="text-sm leading-relaxed mb-4">
              Authentic Himalayan Kitchen bringing the soul of Nepal, Tibet, and Bhutan to your plate in GK-2.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="text-stone-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Facebook" className="text-stone-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
             <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-4">Visit Us</h4>
             <div className="flex gap-3 mb-3 items-start">
               <MapPin className="w-5 h-5 text-yeti-saffron shrink-0" />
               <p className="text-sm">{ADDRESS}</p>
             </div>
             <div className="flex gap-3 items-center">
               <Phone className="w-5 h-5 text-yeti-saffron shrink-0" />
               <p className="text-sm">{PHONE_DISPLAY}</p>
             </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><a href={MENU_LINK} className="hover:text-yeti-saffron transition-colors">Food Menu</a></li>
              <li><a href="#reservation" className="hover:text-yeti-saffron transition-colors">Book a Table</a></li>
              <li><a href="#order" className="hover:text-yeti-saffron transition-colors">Order Online</a></li>
              <li><a href="#experience" className="hover:text-yeti-saffron transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-4">Hours</h4>
            <p className="text-sm mb-2">Open Daily</p>
            <p className="text-white font-medium">12:00 PM – 11:00 PM</p>
          </div>

        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
           <p>&copy; {new Date().getFullYear()} Yeti — The Himalayan Kitchen. All rights reserved.</p>
           <div className="flex gap-4 mt-4 md:mt-0">
             <a href="#" className="hover:text-white">Privacy Policy</a>
             <a href="#" className="hover:text-white">Terms of Service</a>
           </div>
        </div>
      </div>
    </footer>
  );
};