import React from 'react';
import { SIGNATURE_DISHES, MENU_LINK } from '../constants';

export const MenuHighlights: React.FC = () => {
  return (
    <section id="menu" className="py-20 bg-stone-900 text-stone-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">Must-try at GK-2</h2>
            <p className="text-stone-400">Curated favorites from our kitchen.</p>
          </div>
          <a 
            href={MENU_LINK} 
            className="text-yeti-saffron font-bold hover:text-white transition-colors border-b border-yeti-saffron pb-1"
          >
            View Full Menu &rarr;
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SIGNATURE_DISHES.map((dish) => (
            <div 
              key={dish.id} 
              className="group bg-stone-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-2 right-2 flex gap-1">
                   {dish.tags.map(tag => (
                     <span key={tag} className="text-[10px] uppercase font-bold tracking-wider bg-black/60 text-white px-2 py-1 rounded backdrop-blur-md">
                       {tag}
                     </span>
                   ))}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold font-serif mb-2 text-yeti-saffron group-hover:text-white transition-colors">
                  {dish.name}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Menu Snapshot Text */}
        <div className="mt-16 bg-stone-800/50 p-8 rounded-xl border border-stone-700/50">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Soups & Momos</h3>
              <ul className="space-y-2 text-stone-300 text-sm">
                <li className="flex justify-between border-b border-stone-700 pb-1"><span>Classic Steamed Momos</span> <span className="text-stone-500">Veg/Chicken/Pork</span></li>
                <li className="flex justify-between border-b border-stone-700 pb-1"><span>Kothe (Pan-fried) Momos</span> <span className="text-stone-500">Signature</span></li>
                <li className="flex justify-between border-b border-stone-700 pb-1"><span>Thentuk (Hand-pulled Noodle Soup)</span> <span className="text-stone-500">Hearty</span></li>
                <li className="flex justify-between border-b border-stone-700 pb-1"><span>Shabalay (Meat Pie)</span> <span className="text-stone-500">Crispy</span></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Platters & Mains</h3>
              <ul className="space-y-2 text-stone-300 text-sm">
                <li className="flex justify-between border-b border-stone-700 pb-1"><span>Thakali Thali</span> <span className="text-stone-500">Best Seller</span></li>
                <li className="flex justify-between border-b border-stone-700 pb-1"><span>Newari Khaja Set</span> <span className="text-stone-500">Traditional</span></li>
                <li className="flex justify-between border-b border-stone-700 pb-1"><span>Pork with Bamboo Shoot</span> <span className="text-stone-500">Spicy</span></li>
                <li className="flex justify-between border-b border-stone-700 pb-1"><span>Chicken/Veg Datchi</span> <span className="text-stone-500">Cheesy</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 text-center">
             <a href={MENU_LINK} className="inline-block px-8 py-3 border border-yeti-saffron text-yeti-saffron hover:bg-yeti-saffron hover:text-white rounded transition-colors font-medium">
               Explore Full Menu
             </a>
          </div>
        </div>
      </div>
    </section>
  );
};