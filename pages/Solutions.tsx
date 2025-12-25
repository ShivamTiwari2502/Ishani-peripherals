
import React from 'react';

const Solutions: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-1000">
      {/* CCTV & Surveillance Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h1 className="text-sky-600 font-bold text-sm tracking-[0.4em] uppercase mb-8">Secure Infrastructure</h1>
            <h2 className="text-7xl font-bold tracking-tighter mb-10 text-slate-900">INTELLIGENT<br /><span className="text-sky-500">EYES.</span></h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-12 font-medium">
              Ishani Peripherals sets the standard for smart surveillance. We deploy 4K NVR ecosystems that protect your investments with AI-driven monitoring and global accessibility.
            </p>
            <div className="grid grid-cols-1 gap-8 mb-12">
              {[
                { title: "Smart NVR Arrays", desc: "Redundant storage for up to 12 months of high-def footage." },
                { title: "AI Human Detection", desc: "Advanced neural networks to reduce false alarm triggers." },
                { title: "Edge Computing", desc: "Localized processing for ultra-fast alert notifications." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 items-start group">
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600 font-bold text-lg group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="bg-slate-900 text-white px-12 py-6 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-sky-600 hover:shadow-2xl hover:shadow-sky-100 transition-all">
              Consult Security Specialist
            </button>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-sky-100 rounded-full blur-[100px] opacity-30"></div>
            <img 
              src="https://images.unsplash.com/photo-1557597774-9d2739f85a76?auto=format&fit=crop&q=80&w=1000" 
              alt="CCTV Lab" 
              className="w-full h-[700px] object-cover rounded-[4rem] shadow-2xl relative z-10 border-8 border-white"
            />
          </div>
        </div>
      </section>

      {/* Wholesale & Bulk Supply */}
      <section className="py-32 bg-sky-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1 relative">
               <div className="grid grid-cols-2 gap-6 p-4">
                  <div className="space-y-6">
                    <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400" className="w-full aspect-[3/4] object-cover rounded-3xl shadow-xl grayscale hover:grayscale-0 transition-all" />
                    <img src="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400" className="w-full aspect-square object-cover rounded-3xl shadow-xl" />
                  </div>
                  <div className="space-y-6 pt-12">
                    <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=400" className="w-full aspect-square object-cover rounded-3xl shadow-xl" />
                    <img src="https://images.unsplash.com/photo-1563770660941-20978e870e93?auto=format&fit=crop&q=80&w=400" className="w-full aspect-[3/4] object-cover rounded-3xl shadow-xl grayscale hover:grayscale-0 transition-all" />
                  </div>
               </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-sky-600 font-bold text-sm tracking-[0.4em] uppercase mb-8">Supply Chain Partner</h2>
              <h3 className="text-6xl font-bold tracking-tighter mb-10 text-slate-900">BULK IT<br />SOLUTIONS.</h3>
              <p className="text-slate-500 text-lg leading-relaxed mb-12 font-medium">
                Scaling your retail operation or IT firm? Ishani Peripherals offers wholesale pricing on RAM, Storage, and CPU modules with guaranteed batch consistency and rapid logistics.
              </p>
              <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-sky-100 border border-sky-100">
                <h4 className="font-bold mb-8 text-2xl tracking-tight text-slate-900 text-center">Partnership Inquiry</h4>
                <form className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="text" placeholder="Contact Name" className="w-full p-4 bg-slate-50 rounded-xl border border-transparent focus:border-sky-400 outline-none text-sm transition-all" />
                    <input type="email" placeholder="Business Email" className="w-full p-4 bg-slate-50 rounded-xl border border-transparent focus:border-sky-400 outline-none text-sm transition-all" />
                  </div>
                  <select className="w-full p-4 bg-slate-50 rounded-xl border border-transparent focus:border-sky-400 outline-none text-sm text-slate-400 appearance-none">
                    <option>Business Volume (Monthly)</option>
                    <option>₹50k - ₹5L</option>
                    <option>₹5L - ₹25L</option>
                    <option>₹25L+</option>
                  </select>
                  <textarea placeholder="Tell us about your inventory needs..." rows={4} className="w-full p-4 bg-slate-50 rounded-xl border border-transparent focus:border-sky-400 outline-none text-sm transition-all"></textarea>
                  <button className="w-full bg-sky-600 text-white py-5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl shadow-sky-200">
                    Submit Partnership Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block w-20 h-20 bg-sky-50 rounded-3xl mb-10 flex items-center justify-center text-4xl shadow-inner border border-sky-100">
            🎧
          </div>
          <h2 className="text-5xl font-bold tracking-tighter mb-10 text-slate-900">ENGINEERED SUPPORT AT SCALE.</h2>
          <p className="text-slate-500 text-lg mb-16 font-medium">Our helpdesk isn't just a call center; it's a squad of hardware engineers ready to troubleshoot your infrastructure 24/7.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 bg-slate-50 rounded-3xl hover:bg-sky-600 hover:text-white transition-all group">
              <h4 className="font-bold mb-3">Enterprise Desk</h4>
              <p className="text-sm opacity-60">enterprise@ishani.com</p>
            </div>
            <div className="p-10 bg-slate-50 rounded-3xl hover:bg-sky-600 hover:text-white transition-all group">
              <h4 className="font-bold mb-3">Retail Support</h4>
              <p className="text-sm opacity-60">help@ishani.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
