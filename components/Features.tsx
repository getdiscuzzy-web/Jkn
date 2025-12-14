import React from 'react';
import { Utensils, Flame, Mountain } from 'lucide-react';

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-stone-50 text-stone-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-yeti-umber mb-4">Why people travel to Yeti</h2>
          <div className="w-24 h-1 bg-yeti-saffron mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Feature 1 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6 text-yeti-saffron group-hover:scale-110 transition-transform">
              <Utensils className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 font-serif">Authentic Recipes</h3>
            <p className="text-stone-600 leading-relaxed">
              Traditional Himalayan recipes — momos, thukpa, datchi — made with care using ingredients sourced to maintain the true taste of the hills.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6 text-yeti-saffron group-hover:scale-110 transition-transform">
              <Flame className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 font-serif">Comfort Food, Elevated</h3>
            <p className="text-stone-600 leading-relaxed">
              Hearty broths and hand-pulled noodles that warm you like a mountain hearth. It's not just food, it's comfort.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6 text-yeti-saffron group-hover:scale-110 transition-transform">
              <Mountain className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 font-serif">Warm, Earthy Ambience</h3>
            <p className="text-stone-600 leading-relaxed">
              Wooden textures, Himalayan artefacts and soft lighting transport you to a cozy retreat in the mountains.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};