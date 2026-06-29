import React from 'react';

export default function Offers() {
  // Replace with your company WhatsApp phone number
  const WHATSAPP_NUMBER = "919876543210"; 

  const handleWhatsAppRedirect = (dealName) => {
    const message = encodeURIComponent(`Hi Zain Wash, I am interested in claiming the "${dealName}" promotion. Could you please share the next steps?`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <section id="offers" className="py-20 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Intro Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-red-500">
              [ Limited-Time Promotions ]
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Current Zain Wash Deals
            </h2>
          </div>
          <p className="text-slate-600 max-w-md text-sm md:text-base">
            Take advantage of manufacturing promotions, regional instant rebates, and free value-added delivery packages valid this month.
          </p>
        </div>

        {/* Promo Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Bundle Discount */}
          <div className="relative rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 md:p-10 text-white flex flex-col justify-between overflow-hidden shadow-lg">
            <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/10 blur-xl" />
            
            <div className="space-y-4">
              <span className="inline-block bg-white/20 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Smart Home Bundle
              </span>
              <h3 className="text-2xl md:text-3xl font-bold max-w-xs leading-tight">
                Save ₹15,000 on Perfect Match Laundry Pairs
              </h3>
              <p className="text-blue-100 text-sm max-w-sm">
                Purchase any premium Zain Wash smart front-loader alongside its companion intelligent heat-pump dryer to unlock direct instant savings.
              </p>
            </div>

            <div className="pt-8 flex items-center justify-between gap-4 border-t border-white/10 mt-6 z-10">
              <div className="text-xs text-blue-100">
                <strong>Valid Until:</strong> This Month Only
              </div>
              <button 
                onClick={() => handleWhatsAppRedirect("Smart Home Bundle Pairs")}
                className="inline-flex items-center gap-1 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50 transition shrink-0"
              >
                Claim Bundle &rarr;
              </button>
            </div>
          </div>

          {/* Card 2: Trade-In Promotion */}
          <div className="relative rounded-3xl bg-slate-900 p-8 md:p-10 text-white flex flex-col justify-between overflow-hidden shadow-lg">
            <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-blue-500/10 blur-xl" />

            <div className="space-y-4">
              <span className="inline-block bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide border border-emerald-500/20">
                Eco Exchange
              </span>
              <h3 className="text-2xl md:text-3xl font-bold max-w-xs leading-tight">
                Up to ₹10,000 Exchange Credit
              </h3>
              <p className="text-slate-400 text-sm max-w-sm">
                Upgrade from your old energy-guzzling model. We will pick up, safely haul away, and responsibly recycle your old washer for free.
              </p>
            </div>

            <div className="pt-8 flex items-center justify-between gap-4 border-t border-slate-800 mt-6 z-10">
              <div className="text-xs text-slate-400">
                <strong>Program Status:</strong> Continuous
              </div>
              <button 
                onClick={() => handleWhatsAppRedirect("Appliance Trade-In Credit")}
                className="inline-flex items-center gap-1 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-700 border border-slate-700 transition shrink-0"
              >
                Value My Trade &rarr;
              </button>
            </div>
          </div>

        </div>

        {/* Perks banner below */}
        <div className="mt-12 grid grid-cols-1 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 rounded-2xl bg-slate-50 p-6 border border-slate-100">
          <div className="flex items-center gap-4 px-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 font-bold text-lg">
              ■
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Free Elite Delivery</h4>
              <p className="text-xs text-slate-500">Includes complete unboxing and direct installation support.</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 px-4 border-y border-slate-200/60 sm:border-y-0 sm:border-x lg:border-x-0 lg:border-r">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 font-bold text-lg">
              ⚙
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">30-Day Home Trial</h4>
              <p className="text-xs text-slate-500">Love your cleaner fabrics or return hassle-free.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 sm:col-span-2 lg:col-span-1 justify-self-start sm:justify-self-center lg:justify-self-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 font-bold text-lg">
              %
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Easy No-Cost EMI</h4>
              <p className="text-xs text-slate-500">Flexible interest-free financing options over 12 months.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}