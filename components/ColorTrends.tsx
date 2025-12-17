import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ColorPalette } from '../types';

const trends: ColorPalette[] = [
  {
    id: 1,
    name: 'Desert Modern',
    description: 'Warm, earthy tones that bring the outdoors in.',
    colors: ['#D4B996', '#A67B5B', '#8C5E3C', '#E2D1C3'],
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Nordic Calm',
    description: 'Cool blues and soft greys for tranquility.',
    colors: ['#E6E8E6', '#CED4DA', '#ADB5BD', '#6C757D'],
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Spiced Saffron',
    description: 'Bold, energetic yellows and vibrant ambers.',
    colors: ['#FFC300', '#FF5733', '#C70039', '#900C3F'],
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Urban Jungle',
    description: 'Deep greens and botanical hues.',
    colors: ['#2D6A4F', '#40916C', '#52B788', '#D8F3DC'],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop'
  }
];

const ColorTrends: React.FC = () => {
  return (
    <section id="trends" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-amber-600 font-medium tracking-wide uppercase mb-2">2024 Collection</h2>
            <h3 className="text-4xl font-serif font-bold text-stone-900">Trending Palettes</h3>
          </div>
          <button className="hidden md:flex items-center gap-2 text-stone-600 hover:text-amber-600 transition font-medium">
            View All Trends <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x">
          {trends.map((trend) => (
            <div 
              key={trend.id} 
              className="min-w-[300px] md:min-w-[400px] bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group snap-center overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={trend.image} 
                  alt={trend.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-2xl font-serif font-bold">{trend.name}</h4>
                  <p className="text-stone-200 text-sm">{trend.description}</p>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-3 font-medium">Palette Code</p>
                <div className="flex gap-0 rounded-lg overflow-hidden h-16 shadow-inner">
                  {trend.colors.map((color, idx) => (
                    <div 
                      key={idx} 
                      className="flex-1 h-full group/color relative transition-all hover:flex-[1.5]"
                      style={{ backgroundColor: color }}
                    >
                        <div className="absolute bottom-0 left-0 right-0 p-1 text-[10px] bg-black/50 text-white opacity-0 group-hover/color:opacity-100 transition-opacity text-center truncate">
                            {color}
                        </div>
                    </div>
                  ))}
                </div>
                <button className="mt-6 w-full py-3 border border-stone-200 rounded-lg text-stone-700 font-medium hover:border-amber-500 hover:text-amber-600 transition">
                    Shop This Look
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ColorTrends;
