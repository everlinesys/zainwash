import React from 'react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
            {/* Upper Footer: Newsletter & Core Message */}
            <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 pb-12 border-b border-slate-800 items-center">

                    {/* Brand/Pitch */}
                    <div className="lg:col-span-5 space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-black text-lg">
                                Z
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">
                                Zain<span className="text-blue-500">Wash</span>
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 max-w-sm">
                            Revolutionizing modern home laundry with smart engineering, industry-leading energy efficiency, and unbeatable garment care.
                        </p>
                    </div>

                    {/* Newsletter Form */}
                    <div className="lg:col-span-7 space-y-3 sm:max-w-md lg:max-w-none ml-auto w-full">
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
                            Subscribe to our newsletter
                        </h3>
                        <p className="text-xs text-slate-400">
                            Get updates on new product launches, laundry tips, and exclusive seasonal promotions.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                required
                                placeholder="Enter your email address"
                                className="w-full rounded-xl bg-slate-800/80 border border-slate-700 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:bg-slate-800"
                            />
                            <button
                                type="submit"
                                className="inline-flex justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-500 transition duration-150 shrink-0"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>

                </div>

                {/* Middle Footer: Link Columns */}
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5 pt-12">

                    {/* Column 1: Shop */}
                    <div className="space-y-4">
                        <h4 className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Shop Products</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#front-load" className="hover:text-white transition">Front Load Washers</a></li>
                            <li><a href="#top-load" className="hover:text-white transition">Top Load Washers</a></li>
                            <li><a href="#washer-dryer" className="hover:text-white transition">Washer Dryer Combos</a></li>
                            <li><a href="#accessories" className="hover:text-white transition">Parts &amp; Accessories</a></li>
                        </ul>
                    </div>

                    {/* Column 2: Innovation */}
                    <div className="space-y-4">
                        <h4 className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Innovation</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#smart-link" className="hover:text-white transition">ZainSmart Connectivity</a></li>
                            <li><a href="#eco-inverter" className="hover:text-white transition">Eco-Inverter Tech</a></li>
                            <li><a href="#stain-guide" className="hover:text-white transition">AI Stain Removal</a></li>
                            <li><a href="#sustainability" className="hover:text-white transition">Sustainability Mission</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Support */}
                    <div className="space-y-4">
                        <h4 className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Support &amp; Help</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#manuals" className="hover:text-white transition">Product Manuals</a></li>
                            <li><a href="#warranty" className="hover:text-white transition">Register Warranty</a></li>
                            <li><a href="#service" className="hover:text-white transition">Schedule a Repair</a></li>
                            <li><a href="#faqs" className="hover:text-white transition">Frequently Asked Questions</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Company */}
                    <div className="space-y-4">
                        <h4 className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Our Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#about" className="hover:text-white transition">About Zain Wash</a></li>
                            <li><a href="#careers" className="hover:text-white transition">Careers</a></li>
                            <li><a href="#press" className="hover:text-white transition">Press Room</a></li>
                            <li><a href="#dealers" className="hover:text-white transition">Find a Dealer</a></li>
                        </ul>
                    </div>

                    {/* Column 5: Contact Info */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
                        <h4 className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Contact Us</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li className="flex flex-col">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-500">Call</span>
                                <span className="text-white">1-800-ZAIN-WASH</span>
                            </li>
                            <li className="flex flex-col">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-500">Email</span>
                                <span>support@zainwash.com</span>
                            </li>
                            <li className="flex flex-col">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-500">HQ Address</span>
                                <span className="leading-snug">100 Appliance Blvd, Suite 400, Chicago, IL</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Lower Footer: Copyright, Legal & Trust Signals */}
                <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* Copyright & Legal Links */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-slate-500 text-center md:text-left">
                        <span>&copy; {currentYear} Zain Wash Appliances Inc. All rights reserved.</span>
                        <div className="flex gap-4">
                            <a href="#privacy" className="hover:text-slate-400 transition">Privacy Policy</a>
                            <a href="#terms" className="hover:text-slate-400 transition">Terms of Service</a>
                            <a href="#cookies" className="hover:text-slate-400 transition">Cookie Settings</a>
                        </div>
                    </div>

                    {/* Text Social Links & Secure Seal */}
                    <div className="flex items-center gap-6">
                        {/* Text Social Links */}
                        <div className="flex gap-4 text-xs font-medium tracking-wide uppercase text-slate-500">
                            <a href="#facebook" className="hover:text-white transition">FB</a>
                            <a href="#instagram" className="hover:text-white transition">IG</a>
                            <a href="#twitter" className="hover:text-white transition">TW</a>
                            <a href="#youtube" className="hover:text-white transition">YT</a>
                        </div>

                        {/* Trust Signal Divider */}
                        <span className="h-4 w-px bg-slate-800 hidden sm:block" />

                        {/* Security Badge (Pure CSS Representation) */}
                        <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 border border-slate-800 rounded-lg px-3 py-1.5 bg-slate-900/50">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            <span>100% Secure System</span>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
}