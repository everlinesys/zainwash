import React, { useState } from 'react';
import { Star, Eye, Shield, ArrowRight } from 'lucide-react';

const ALL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Zain Wash UltraClean X1',
    category: 'front-load',
    price: 649,
    originalPrice: 799,
    rating: 4.9,
    reviews: 142,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=500&auto=format&fit=crop',
    badge: 'Best Seller',
    tag: 'AI-Powered'
  },
  {
    id: 'p2',
    name: 'EcoWave Top-Loader Pro',
    category: 'top-load',
    price: 499,
    originalPrice: 549,
    rating: 4.7,
    reviews: 98,
    image: 'https://images.unsplash.com/photo-1545173168-9f1947e8017e?q=80&w=500&auto=format&fit=crop',
    badge: 'Eco Saving',
    tag: 'Turbo Impulse'
  },
  {
    id: 'p3',
    name: 'SmartSpace Wash & Dry 360',
    category: 'combo',
    price: 899,
    originalPrice: 1049,
    rating: 4.8,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=500&auto=format&fit=crop',
    badge: 'Space Saver',
    tag: 'Condensation Dry'
  },
  {
    id: 'p4',
    name: 'Zain Wash Prestige Front-Load',
    category: 'front-load',
    price: 749,
    rating: 4.9,
    reviews: 41,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=500&auto=format&fit=crop',
    badge: 'Premium',
    tag: 'Steam Allergy Care'
  }
];

export default function Products() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProducts = activeFilter === 'all' 
    ? ALL_PRODUCTS 
    : ALL_PRODUCTS.filter(p => p.category === activeFilter);

  return (
    <section id="products" className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Explore the Zain Wash Lineup
          </h2>
          <p className="text-lg text-slate-600">
            Engineered with precise modern configurations tailored to your space, load size, and fabric care expectations.
          </p>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {['all', 'front-load', 'top-load', 'combo'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-5 py-2 rounded-xl text-sm font-semibold capitalize transition ${
                  activeFilter === tab
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10'
                    : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {tab === 'all' ? 'All Models' : tab.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid Layout */}
        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-xl transition duration-300">
              
              {/* Image Canvas Container */}
              <div className="relative aspect-square overflow-hidden bg-slate-100 group-hover:opacity-95">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 bg-slate-900/95 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-md shadow-sm">
                    {product.badge}
                  </span>
                )}
                <span className="absolute bottom-4 right-4 bg-blue-50/90 backdrop-blur-sm text-blue-700 text-[11px] font-bold px-2 py-0.5 rounded-md border border-blue-100">
                  {product.tag}
                </span>
              </div>

              {/* Specs & Metadata */}
              <div className="flex flex-1 flex-col p-5 space-y-3">
                <div className="flex items-center gap-1">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-500 font-medium">({product.reviews})</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition">
                  <a href={`#product-${product.id}`}>
                    <span className="absolute inset-0" />
                    {product.name}
                  </a>
                </h3>

                {/* Pricing & Footer row */}
                <div className="flex items-baseline gap-2 pt-2 mt-auto border-t border-slate-50">
                  <span className="text-xl font-black text-slate-900">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-slate-400 line-through">${product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}