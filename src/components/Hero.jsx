import React from 'react';
import { ShoppingBag, Sparkles, ShieldCheck, Zap, ArrowRight, Activity, Droplet } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white flex items-center pt-24 pb-16">
            {/* Ambient Background Lights */}
            <div className="absolute top-0 right-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[140px] animate-pulse" />
            <div className="absolute bottom-10 left-10 -z-10 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[120px]" />
            
            {/* Tech Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />

            <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 items-center">

                    {/* Left Column: Content */}
                    <div className="space-y-8 lg:col-span-7 text-center lg:text-left">
                        {/* Tagline Badge */}
                        <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 border border-slate-800 px-4 py-1.5 text-xs font-medium text-blue-400 tracking-wider uppercase backdrop-blur-md">
                            <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-spin [animation-duration:4s]" />
                            <span>The New Era of Fabric Care</span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl xl:text-7xl leading-[1.1] bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                            Smarter Care.<br />
                            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                                Flawless Clean.
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-400 font-light leading-relaxed">
                            Meet the <span className="text-white font-medium">Zain Wash AI-Series</span>. Engineered with proactive fabric-sensing arrays, ultra-efficient hydro-management, and structural acoustics that redefine quiet luxury.
                        </p>

                        {/* Call to Actions */}
                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                            <button className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-sm font-semibold text-slate-950 shadow-xl shadow-cyan-500/10 hover:opacity-95 transition-all duration-300 transform hover:-translate-y-0.5">
                                <ShoppingBag className="h-4 w-4" />
                                Shop Zain Wash Series
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </button>
                            <button className="inline-flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 px-8 py-4 text-sm font-semibold text-slate-300 hover:text-white backdrop-blur-md transition duration-300">
                                Explore Tech Ecosystem
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="pt-8 border-t border-slate-900 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
                            <div>
                                <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">50%</p>
                                <p className="text-[11px] text-slate-500 uppercase tracking-wider mt-1">Less Energy Consumption</p>
                            </div>
                            <div className="border-l border-slate-900 pl-6">
                                <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">12 <span className="text-sm font-normal text-slate-500">kg</span></p>
                                <p className="text-[11px] text-slate-500 uppercase tracking-wider mt-1">Smart Load Capacity</p>
                            </div>
                            <div className="border-l border-slate-900 pl-6">
                                <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">10 <span className="text-sm font-normal text-slate-500">Yr</span></p>
                                <p className="text-[11px] text-slate-500 uppercase tracking-wider mt-1">Inverter Motor Warranty</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visual Showcase */}
                    <div className="relative lg:col-span-5 flex justify-center">
                        <div className="relative w-full max-w-sm lg:max-w-none aspect-[4/5] bg-gradient-to-b from-slate-900/60 to-slate-950/90 border border-slate-800/80 rounded-3xl p-5 shadow-2xl backdrop-blur-xl flex flex-col justify-between overflow-hidden group">
                            
                            {/* Inner Card Light Glow */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                            {/* Top Card Navigation */}
                            <div className="flex justify-between items-center relative z-10">
                                <span className="text-[10px] font-mono tracking-widest text-slate-500">SYS // ULTRA-CLEAN X1</span>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-400 text-[10px] font-bold tracking-wider uppercase border border-blue-500/20">
                                    <Activity className="h-3 w-3 animate-pulse" /> AI Active
                                </span>
                            </div>

                            {/* Center Image Container */}
                            <div className="relative my-6 flex-1 flex items-center justify-center overflow-hidden rounded-2xl bg-slate-950 border border-slate-900">
                                <img
                                    src="https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=800&auto=format&fit=crop"
                                    alt="Zain Wash Premium Front Load Washing Machine"
                                    className="w-4/5 h-auto object-cover opacity-80 mix-blend-lighten group-hover:scale-105 transition-transform duration-700"
                                />
                                {/* Cybernetic Scan Line Effect */}
                                <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent top-0 animate-[bounce_4s_infinite]" />
                            </div>

                            {/* Floating Contextual Tech Stats */}
                            <div className="grid grid-cols-2 gap-3 relative z-10">
                                <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-xl border border-slate-800/50 backdrop-blur-sm">
                                    <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-800/30 text-cyan-400">
                                        <Droplet className="h-4 w-4" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-xs font-semibold text-slate-200">HydroSmart™</p>
                                        <p className="text-[10px] text-slate-500">Auto dosage metrics</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-xl border border-slate-800/50 backdrop-blur-sm">
                                    <div className="p-2 rounded-lg bg-amber-950 border border-amber-800/30 text-amber-400">
                                        <Zap className="h-4 w-4" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-xs font-semibold text-slate-200">EcoInverter</p>
                                        <p className="text-[10px] text-slate-500">Silent drive array</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}