import React, { useState } from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

const products: Product[] = [
  {
    id: 1,
    name: 'Amber Precision 2"',
    category: 'Brush',
    price: 18.99,
    description: 'Angled sash brush for perfect trim lines.',
    image: 'https://images.unsplash.com/photo-1572048572872-2394404cf1f3?q=80&w=800&auto=format&fit=crop',
    badge: 'Best Seller'
  },
  {
    id: 2,
    name: 'Pro-Finish Roller Kit',
    category: 'Kit',
    price: 34.50,
    description: 'Includes tray, frame, and 2 microfiber covers.',
    image: 'https://images.unsplash.com/photo-1533630762319-537443ee9eb4?q=80&w=800&auto=format&fit=crop',
    badge: 'New'
  },
  {
    id: 3,
    name: 'Amber Flat 3"',
    category: 'Brush',
    price: 22.00,
    description: 'Wide coverage for large flat surfaces.',
    image: 'https://images.unsplash.com/photo-1469037784699-75dcff1cbf75?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Detail Artist Set',
    category: 'Brush',
    price: 28.99,
    description: 'Fine tips for intricate work and touch-ups.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop',
  }
];

const ProductShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Brush', 'Roller', 'Kit'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-amber-600 font-medium tracking-wide uppercase mb-2">Our Craft</h2>
            <h3 className="text-4xl font-serif font-bold text-stone-900 mb-4">Professional Tools for Everyone</h3>
            <p className="text-stone-600">
                Whether you're a seasoned professional or a weekend warrior, Amber tools are designed to hold more paint and deliver a smoother finish.
            </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category
                  ? 'bg-amber-600 text-white shadow-md ring-2 ring-amber-600 ring-offset-2'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group bg-stone-50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-stone-100 animate-in fade-in zoom-in-95 duration-500">
              <div className="relative aspect-square overflow-hidden bg-white">
                {product.badge && (
                    <span className="absolute top-3 left-3 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                        {product.badge}
                    </span>
                )}
                <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-md translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 text-amber-600 hover:bg-amber-600 hover:text-white">
                    <ShoppingCart className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5">
                <div className="text-xs text-stone-500 uppercase tracking-wide mb-1">{product.category}</div>
                <h4 className="font-serif font-bold text-lg text-stone-900 mb-1 group-hover:text-amber-600 transition-colors">
                    {product.name}
                </h4>
                <p className="text-sm text-stone-600 mb-3 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between mt-4">
                    <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                    </div>
                    <span className="font-medium text-stone-900">${product.price.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-stone-500">
            No products found in this category.
          </div>
        )}
        
        <div className="mt-16 text-center">
            <button className="border-2 border-stone-900 text-stone-900 px-10 py-3 rounded-full font-medium hover:bg-stone-900 hover:text-white transition-colors">
                View All Products
            </button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;