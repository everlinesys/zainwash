import React, { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Replace with your company WhatsApp phone number
  const WHATSAPP_NUMBER = "919876543210"; 

  const handleWhatsAppChat = () => {
    const message = encodeURIComponent("Hi Zain Wash! I am exploring your premium washing machines on your website and would like to chat with an expert.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-black text-xl">
              Z
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Zain<span className="text-blue-600">Wash</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="relative group py-2">
              <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-600 transition">
                Models 
                <span className="text-[10px] text-slate-400 transition-transform group-hover:rotate-180 inline-block">▼</span>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 mt-1 w-48 rounded-xl bg-white p-2 shadow-lg ring-1 ring-slate-900/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <a href="#front-load" className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">Front Load</a>
                <a href="#top-load" className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">Top Load</a>
                <a href="#washer-dryer" className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">Washer Dryer Combo</a>
              </div>
            </div>
            
            <a href="#smart-tech" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Smart Tech</a>
            <a href="#support" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Support</a>
            <a href="#offers" className="text-sm font-medium text-red-500 hover:text-red-600 transition font-semibold">Special Offers</a>
          </nav>

          {/* Right Side Utility Action (WhatsApp Redirect Button) */}
          <div className="hidden md:block">
            <button 
              onClick={handleWhatsAppChat}
              className="rounded-full bg-slate-900 hover:bg-slate-800 px-5 py-2 text-xs font-semibold text-white tracking-wide transition duration-150"
            >
              Chat with Experts
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-50 font-bold text-sm select-none"
              aria-label="Toggle navigation"
            >
              {isMobileMenuOpen ? 'CLOSE' : 'MENU'}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-6 md:hidden space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Product Categories</p>
          <a href="#front-load" className="block text-base font-medium text-slate-800 hover:text-blue-600">Front Load Washers</a>
          <a href="#top-load" className="block text-base font-medium text-slate-800 hover:text-blue-600">Top Load Washers</a>
          <a href="#smart-tech" className="block text-base font-medium text-slate-800 hover:text-blue-600">Smart Technology</a>
          
          <hr className="border-slate-100" />
          
          <a href="#support" className="block text-base font-medium text-slate-800 hover:text-blue-600">Customer Support</a>
          <a href="#offers" className="block text-base font-medium text-red-500">Special Offers</a>
          
          <div className="pt-2">
            <button 
              onClick={handleWhatsAppChat}
              className="w-full text-center rounded-xl bg-emerald-600 hover:bg-emerald-700 py-3 text-sm font-semibold text-white transition duration-150"
            >
              Connect on WhatsApp
            </button>
          </div>
        </div>
      )}
    </header>
  );
}