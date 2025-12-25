
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Solutions from './pages/Solutions';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('button') || target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div 
      className="custom-cursor" 
      style={{ 
        left: `${position.x}px`, 
        top: `${position.y}px`,
        transform: `translate(-50%, -50%) scale(${isHovering ? 1.8 : 1}) rotate(${isHovering ? '-10deg' : '0deg'})`,
      }} 
    >
      💻
    </div>
  );
};

const Header = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-sky-100">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-10 h-10 bg-sky-600 rounded-lg flex items-center justify-center text-white text-xl">
            IP
          </div>
          <span className="text-slate-900">ISHANI</span>
          <span className="text-sky-500 font-light">PERIPHERALS</span>
        </Link>
        <div className="flex gap-10 items-center">
          <Link to="/" className={`text-sm font-semibold uppercase tracking-widest transition-colors ${isActive('/') ? 'text-sky-600' : 'text-slate-400 hover:text-sky-600'}`}>Home</Link>
          <Link to="/shop" className={`text-sm font-semibold uppercase tracking-widest transition-colors ${isActive('/shop') ? 'text-sky-600' : 'text-slate-400 hover:text-sky-600'}`}>Shop</Link>
          <Link to="/solutions" className={`text-sm font-semibold uppercase tracking-widest transition-colors ${isActive('/solutions') ? 'text-sky-600' : 'text-slate-400 hover:text-sky-600'}`}>Solutions</Link>
          <button className="bg-sky-600 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-sky-700 hover:shadow-lg hover:shadow-sky-200 transition-all rounded-full">
            Contact Us
          </button>
        </div>
      </nav>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 text-white py-16">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-1">
        <h3 className="text-xl font-bold mb-6 tracking-tighter">ISHANI PERIPHERALS</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          Your trusted source for cutting-edge hardware solutions. From server-grade components to smart surveillance, we build the backbone of your digital life.
        </p>
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all">FB</div>
          <div className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all">TW</div>
          <div className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all">IN</div>
        </div>
      </div>
      <div>
        <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-sky-400">Inventory</h4>
        <ul className="space-y-4 text-sm text-slate-400">
          <li><Link to="/shop" className="hover:text-white transition-colors">Refurbished Laptops</Link></li>
          <li><Link to="/shop" className="hover:text-white transition-colors">Server Modules</Link></li>
          <li><Link to="/shop" className="hover:text-white transition-colors">SSD & NVMe Storage</Link></li>
          <li><Link to="/shop" className="hover:text-white transition-colors">GPU & Processors</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-sky-400">Services</h4>
        <ul className="space-y-4 text-sm text-slate-400">
          <li><Link to="/solutions" className="hover:text-white transition-colors">CCTV Deployment</Link></li>
          <li><Link to="/solutions" className="hover:text-white transition-colors">NVR Configuration</Link></li>
          <li><Link to="/solutions" className="hover:text-white transition-colors">Bulk Wholesale</Link></li>
          <li><Link to="/solutions" className="hover:text-white transition-colors">Custom Builds</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-sky-400">Support</h4>
        <p className="text-slate-400 text-sm mb-4">Subscribe for tech alerts.</p>
        <div className="flex bg-slate-900 rounded-lg p-1">
          <input type="email" placeholder="Your Email" className="bg-transparent border-none px-3 py-2 text-sm w-full outline-none" />
          <button className="bg-sky-600 text-white px-4 py-2 rounded-md font-bold hover:bg-sky-500 transition-colors">→</button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-900 text-center text-[10px] text-slate-500 tracking-[0.3em] uppercase">
      © 2024 ISHANI PERIPHERALS. ENGINEERED FOR PERFORMANCE.
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <CustomCursor />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/solutions" element={<Solutions />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
