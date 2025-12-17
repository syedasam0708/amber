import React from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import ProductShowcase from './components/ProductShowcase';
import ColorTrends from './components/ColorTrends';
import AIColorConsultant from './components/AIColorConsultant';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      <main>
        <HeroSlider />
        <ProductShowcase />
        <ColorTrends />
        <AIColorConsultant />
      </main>

      <footer id="about" className="bg-stone-900 text-stone-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-stone-800 pb-12">
            <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-serif font-bold text-white block mb-4">Amber</span>
              <p className="mb-6 max-w-sm">
                Crafting premium painting tools for professionals and artists. 
                Experience the difference that quality makes in your next project.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-amber-500 transition"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="hover:text-amber-500 transition"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="hover:text-amber-500 transition"><Twitter className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-4">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-amber-500 transition">All Products</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Brushes</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Rollers</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Accessories</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Kits & Bundles</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-amber-500 transition">Our Story</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Sustainability</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Store Locator</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2024 Amber Paint Tools. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
