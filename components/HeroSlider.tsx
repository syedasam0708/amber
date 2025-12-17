import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=2531&auto=format&fit=crop',
    title: 'Precision in Every Stroke',
    subtitle: 'Discover our handcrafted brushes for the perfect finish.',
    cta: 'Shop Brushes'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2670&auto=format&fit=crop',
    title: 'Roll with Excellence',
    subtitle: 'Professional grade rollers for seamless coverage.',
    cta: 'Shop Rollers'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1594897030264-ab7d87efc473?q=80&w=2670&auto=format&fit=crop',
    title: 'Colors of the Year',
    subtitle: 'Explore the trending palettes for modern homes.',
    cta: 'View Trends'
  }
];

const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="relative h-screen w-full overflow-hidden bg-stone-900">
      {/* Slides */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === current ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Image Overlay */}
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center transform scale-105 animate-[kenburns_20s_infinite]"
              style={{ animation: index === current ? 'kenburns 20s infinite alternate' : 'none' }}
            />
            
            {/* Content */}
            <div className="absolute inset-0 z-20 flex items-center justify-center text-center px-4">
              <div className="max-w-4xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-forwards">
                <h2 className="text-amber-400 font-medium tracking-widest uppercase text-sm md:text-base">
                  Premium Paint Tools
                </h2>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-stone-200 max-w-2xl mx-auto">
                  {slide.subtitle}
                </p>
                <div className="pt-8">
                  <button className="bg-amber-600 text-white px-8 py-4 rounded-full font-medium hover:bg-amber-700 transition-all flex items-center gap-2 mx-auto transform hover:scale-105 active:scale-95">
                    {slide.cta} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === current ? 'bg-amber-500 w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
