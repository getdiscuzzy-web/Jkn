import React from 'react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-stone-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-yeti-umber">
              More than a meal — <br/>a Himalayan experience.
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed">
              Step off the busy streets of GK-2 and into a sanctuary of warmth. Our interiors feature authentic wooden textures, traditional Tibetan prayer wheels, and soft, amber lighting that creates an intimate dining atmosphere.
            </p>
            <p className="text-sm font-bold text-yeti-saffron uppercase tracking-wide">
              Reopened with a refreshed design in June 2025
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white p-4 rounded shadow-sm">
                <p className="font-bold text-stone-900">Cozy Seating</p>
                <p className="text-xs text-stone-500">Perfect for dates & families</p>
              </div>
              <div className="bg-white p-4 rounded shadow-sm">
                <p className="font-bold text-stone-900">Authentic Decor</p>
                <p className="text-xs text-stone-500">Art straight from the hills</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
             <img 
               src="https://picsum.photos/seed/yetiinterior1/400/500" 
               alt="Yeti Interior" 
               className="rounded-lg shadow-md w-full h-64 object-cover transform translate-y-8" 
             />
             <img 
               src="https://picsum.photos/seed/yetiinterior2/400/500" 
               alt="Warm lighting details" 
               className="rounded-lg shadow-md w-full h-64 object-cover" 
             />
              <img 
               src="https://picsum.photos/seed/yetiplating/400/500" 
               alt="Plating Thukpa" 
               className="rounded-lg shadow-md w-full h-64 object-cover transform translate-y-8" 
             />
              <img 
               src="https://picsum.photos/seed/yetitable/400/500" 
               alt="Table setting" 
               className="rounded-lg shadow-md w-full h-64 object-cover" 
             />
          </div>

        </div>
      </div>
    </section>
  );
};