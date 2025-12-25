
import React, { useState, useEffect } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { getHardwareAdvice } from '../geminiService';

const Shop: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(PRODUCTS);
  const [aiInput, setAiInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    if (filter === 'All') {
      setFilteredProducts(PRODUCTS);
    } else {
      setFilteredProducts(PRODUCTS.filter(p => p.category === filter));
    }
  }, [filter]);

  const handleAiConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    
    setIsAiLoading(true);
    const response = await getHardwareAdvice(aiInput);
    setAiResponse(response || "Consultation complete.");
    setIsAiLoading(false);
  };

  return (
    <div className="py-24 bg-white animate-in slide-in-from-bottom-6 duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-10">
          <div>
            <h1 className="text-7xl font-bold tracking-tighter mb-6 text-slate-900">HARDWARE<br /><span className="text-sky-500">EXCHANGE.</span></h1>
            <p className="text-slate-500 max-w-md text-lg">Curated enterprise and retail hardware with guaranteed quality benchmarks.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {['All', 'Laptops', 'Components', 'Storage', 'Server', 'CCTV'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] font-bold uppercase tracking-[0.2em] px-8 py-4 rounded-full border-2 transition-all ${filter === cat ? 'bg-sky-600 text-white border-sky-600 shadow-lg shadow-sky-200' : 'border-slate-100 hover:border-sky-400 text-slate-400 hover:text-sky-600 bg-slate-50/50'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* AI Assistant Section */}
        <div className="mb-24 p-10 bg-sky-50 rounded-[2.5rem] border border-sky-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/40 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-sky-100">💡</div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-sky-600">Smart System Designer</h2>
              <p className="text-slate-900 font-bold text-lg">Not sure what you need? Ask Ishani AI.</p>
            </div>
          </div>
          <form onSubmit={handleAiConsultation} className="flex flex-col md:flex-row gap-4 mb-8 relative z-10">
            <input 
              type="text" 
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              placeholder="I need to build a video editing workstation with 4K support..."
              className="flex-grow p-5 bg-white rounded-2xl border-2 border-transparent focus:border-sky-400 outline-none transition-all shadow-sm text-sm"
            />
            <button 
              disabled={isAiLoading}
              className="bg-slate-900 text-white px-10 py-5 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-sky-600 disabled:opacity-50 shadow-xl transition-all"
            >
              {isAiLoading ? 'Analyzing Gear...' : 'Analyze Requirements'}
            </button>
          </form>
          {aiResponse && (
            <div className="p-8 bg-white rounded-2xl border border-sky-100 animate-in fade-in slide-in-from-top-4 shadow-sm">
              <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap font-medium">{aiResponse}</p>
            </div>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
          {filteredProducts.map(product => (
            <div key={product.id} className="group cursor-none">
              <div className="relative aspect-square overflow-hidden bg-slate-50 rounded-[2.5rem] mb-8 border border-slate-100 group-hover:border-sky-300 transition-colors">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-sky-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                {product.isRefurbished && (
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md border border-sky-200 px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest text-sky-600">
                    Certified Refurbished
                  </div>
                )}
                <div className="absolute bottom-6 left-6 right-6 translate-y-20 group-hover:translate-y-0 transition-transform duration-500">
                   <button className="w-full bg-white text-slate-900 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-2xl hover:bg-sky-600 hover:text-white transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className="px-2">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900">{product.name}</h3>
                  <span className="text-sky-600 font-black text-lg">{product.price}</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] bg-sky-50 text-sky-600 px-3 py-1 rounded-full font-bold uppercase tracking-widest">{product.category}</span>
                </div>
                <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed font-medium">{product.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
