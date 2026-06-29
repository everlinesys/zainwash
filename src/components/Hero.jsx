import React from 'react';
import { ShoppingBag, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/50 py-16 lg:py-24">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-blue-100/40 blur-3xl" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">

                    {/* Left Column: Content */}
                    <div className="space-y-8 lg:col-span-6 text-center lg:text-left">
                        {/* Tagline Badge */}
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600 ring-1 ring-inset ring-blue-600/10">
                            <Sparkles className="h-4 w-4" />
                            <span>Next-Gen Smart Laundry</span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl leading-tight">
                            Smarter Care for Your Clothes with <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Zain Wash</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="mx-auto lg:mx-0 max-w-xl text-lg text-slate-600 sm:text-xl">
                            Experience the perfect blend of powerful stain removal, fabric protection, and eco-friendly efficiency. Engineered to make laundry day effortless.
                        </p>

                        {/* Call to Actions */}
                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition duration-200">
                                <ShoppingBag className="h-5 w-5" />
                                Shop Zain Wash Series
                            </button>
                            <button className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition duration-200">
                                Explore Features
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
                            <div className="flex items-center gap-3 text-left">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                    <Zap className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">5-Star Energy Saving</p>
                                    <p className="text-xs text-slate-500">Eco-inverter technology</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-left">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                    <ShieldCheck className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">10-Year Warranty</p>
                                    <p className="text-xs text-slate-500">Guaranteed durability</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visual Showcase */}
                    <div className="relative lg:col-span-6 flex justify-center">
                        <div className="relative w-full max-w-md lg:max-w-none">
                            {/* Decorative Glow Behind the Machine */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-indigo-100 rounded-2xl filter blur-2xl opacity-40 transform scale-95" />

                            {/* Product Visual Container */}
                            <div className="relative bg-white p-4 rounded-2xl shadow-xl border border-slate-100">
                                <img
                                    src="https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=800&auto=format&fit=crop"
                                    alt="Zain Wash Premium Front Load Washing Machine"
                                    className="w-full h-auto object-cover rounded-xl"
                                />

                                {/* Overlay Feature Tag */}
                                <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-md border border-white/20 flex items-center justify-between">
                                    <div>
                                        <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">New Arrival</p>
                                        <p className="text-base font-bold text-slate-900">Zain Wash UltraClean X1</p>
                                    </div>
                                    <span className="bg-slate-900 text-white text-xs font-bold px-2.5 py-1 rounded-md">
                                        AI-Powered
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}