
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-top-4 duration-1000">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-sky-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-16 z-10 py-20">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-sky-200 rounded-full text-sky-600 text-[10px] font-bold tracking-widest uppercase shadow-sm">
              <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse"></span>
              Tech Excellence Since 2018
            </div>
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter leading-[0.85] text-slate-900">
              ULTIMATE<br /><span className="text-sky-500 underline decoration-sky-100 decoration-8 underline-offset-8">HARDWARE.</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed font-medium">
              Ishani Peripherals delivers high-fidelity IT components, enterprise server stacks, and elite refurbished computing power.
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
              <Link to="/shop" className="bg-slate-900 text-white px-10 py-5 text-xs font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-sky-600 hover:scale-105 transition-all shadow-xl shadow-slate-200 inline-block">
                View Inventory
              </Link>
              <Link to="/solutions" className="bg-white text-slate-900 border-2 border-slate-900 px-10 py-5 text-xs font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-slate-900 hover:text-white transition-all inline-block">
                Our Solutions
              </Link>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="animate-float relative z-10">
              <div className="absolute inset-0 bg-sky-400/20 blur-3xl rounded-full -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=1000" 
                alt="Elite Hardware" 
                className="w-full h-[650px] object-cover rounded-[3rem] shadow-2xl border-4 border-white"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-12 w-64 h-32 bg-white/90 backdrop-blur-md p-6 border border-sky-100 shadow-2xl rounded-2xl z-20">
              <p className="text-4xl font-bold text-sky-600">99.9%</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">Uptime Reliability</p>
            </div>
          </div>
        </div>
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-sky-50 -skew-x-12 translate-x-1/2"></div>
      </section>

      {/* Trust Bar / Marquee */}
      <div className="py-14 bg-sky-50/50 border-y border-sky-100 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-marquee text-sky-900/40">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-3xl font-black mx-12 tracking-tighter uppercase italic">
              DELL • HP • LENOVO • CISCO • NVIDIA • SEAGATE • SAMSUNG • HIKVISION • 
            </span>
          ))}
        </div>
      </div>

      {/* Service Grid */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
            <div>
              <h2 className="text-sky-600 font-bold text-sm tracking-[0.3em] uppercase mb-4">Performance Services</h2>
              <p className="text-5xl font-bold tracking-tight text-slate-900">Empowering Modern Infrastructure</p>
            </div>
            <p className="text-slate-500 text-lg leading-relaxed">
              We don't just sell parts; we provide the architectural foundation for businesses. From custom server builds to intelligent surveillance ecosystems, Ishani Peripherals is your engineering partner.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group p-10 bg-sky-50/30 rounded-3xl border border-transparent hover:border-sky-200 hover:bg-white hover:shadow-2xl hover:shadow-sky-100 transition-all duration-500 cursor-none">
                <div className="text-5xl mb-8 transform group-hover:scale-110 transition-transform">{service.icon}</div>
                <h3 className="text-xl font-bold mb-4 tracking-tight text-slate-900">{service.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-8">{service.description}</p>
                <div className="h-0.5 w-8 bg-sky-400 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
