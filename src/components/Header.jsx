import React, { useState } from 'react';
import { Menu, X, ChevronDown, Search, ShoppingCart, User, HelpCircle } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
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
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-600 transition">
                Washing Machines
                <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
              </button>
              {/* Simple Mega Dropdown on Hover */}
              <div className="absolute top-full left-0 mt-2 w-48 rounded-xl bg-white p-2 shadow-lg ring-1 ring-slate-900/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <a href="#front-load" className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">Front Load</a>
                <a href="#top-load" className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">Top Load</a>
                <a href="#washer-dryer" className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600">Washer Dryer Combo</a>
              </div>
            </div>
            <a href="#smart-tech" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Smart Tech</a>
            <a href="#support" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Support</a>
            <a href="#offers" className="text-sm font-medium text-red-500 hover:text-red-600 transition font-semibold">Special Offers</a>
          </nav>

          {/* Right Side Utility Actions */}
          <div className="hidden sm:flex items-center gap-4 ml-auto lg:ml-0">
            {/* Search Bar */}
            <div className="relative hidden lg:block w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search models, parts..."
                className="w-full rounded-full border border-slate-200 bg-slate-50/50 py-1.5 pl-9 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
              />
            </div>

            {/* Icons */}
            <button className="p-2 text-slate-600 hover:text-blue-600 transition" aria-label="Support">
              <HelpCircle className="h-5 w-5" />
            </button>
            <button className="p-2 text-slate-600 hover:text-blue-600 transition" aria-label="Account">
              <User className="h-5 w-5" />
            </button>
            <button className="relative p-2 text-slate-600 hover:text-blue-600 transition" aria-label="Cart">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                0
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle button */}
          <div className="flex items-center md:hidden gap-2">
            <button className="p-2 text-slate-600 sm:hidden" aria-label="Cart">
              <ShoppingCart className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 transition focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden space-y-3">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm"
            />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-3">Products</p>
          <a href="#front-load" className="block rounded-xl px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50">Front Load Washers</a>
          <a href="#top-load" className="block rounded-xl px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50">Top Load Washers</a>
          <a href="#smart-tech" className="block rounded-xl px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50">Smart Technology</a>
          <hr className="border-slate-100" />
          <a href="#support" className="block rounded-xl px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50">Customer Support</a>
          <a href="#offers" className="block rounded-xl px-3 py-2 text-base font-medium text-red-500 hover:bg-red-50/50">Special Offers</a>
        </div>
      )}
    </header>
  );
}