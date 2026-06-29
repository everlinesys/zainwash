import React, { useState } from 'react';
import { HelpCircle, FileText, Wrench, ShieldAlert, ChevronDown, Phone, Mail, MessageSquare } from 'lucide-react';

const FAQS = [
  {
    id: 'faq-1',
    question: 'What does the "Ub" or "UE" error code mean on my Zain Wash machine?',
    answer: 'This indicates an Unbalanced Load error. The machine detected that the clothing layout is uneven inside the drum, preventing it from spinning safely. Simply pause the cycle, open the door, distribute the heavy items (like towels or blankets) evenly, and press start again.'
  },
  {
    id: 'faq-2',
    question: 'How often should I run the self-cleaning Drum Clean cycle?',
    answer: 'To keep your Zain Wash running efficiently and eliminate mineral buildup, we recommend running the automated Drum Clean cycle once every 40 washes, or roughly once a month. No clothes should be inside the machine during this cycle.'
  },
  {
    id: 'faq-3',
    question: 'How do I connect my washing machine to the ZainSmart mobile app?',
    answer: 'Turn on your machine, press and hold the Smart Link button for 3 seconds until the Wi-Fi icon begins blinking. Open the ZainSmart app on your phone, select "Add Device," and follow the step-by-step on-screen pairing instructions.'
  },
  {
    id: 'faq-4',
    question: 'What is covered under the standard 10-year warranty?',
    answer: 'Our comprehensive warranty covers the Eco-Inverter Motor entirely for 10 years from the date of purchase. It also includes 2 years of full coverage on internal parts and labor for any mechanical anomalies.'
  }
];

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section id="support" className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            We're Here to Help Keep Things Running
          </h2>
          <p className="text-lg text-slate-600">
            Access immediate operational diagnostics, view deep technical literature, or link directly with a certified Zain Wash repair technician.
          </p>
        </div>

        {/* Quick Resource Quick-Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <a href="#manuals" className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition group flex flex-col justify-between">
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Manuals &amp; Downloads</h3>
              <p className="text-xs text-slate-500">Retrieve operational handbooks and installation specifications guidebooks.</p>
            </div>
          </a>

          <a href="#schedule-repair" className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition group flex flex-col justify-between">
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
              <Wrench className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Schedule Field Repair</h3>
              <p className="text-xs text-slate-500">Book an in-home diagnostic appointment with a local certified mechanic.</p>
            </div>
          </a>

          <a href="#warranty-registration" className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition group flex flex-col justify-between">
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
              <HelpCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Error Code Diagnostics</h3>
              <p className="text-xs text-slate-500">Decode control panel warnings instantly without scrolling books.</p>
            </div>
          </a>

          <a href="#warranty-info" className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition group flex flex-col justify-between">
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Warranty Registration</h3>
              <p className="text-xs text-slate-500">Register your appliance online to validate your 10-year motor protection.</p>
            </div>
          </a>
        </div>

        {/* FAQ Block & Sidebar Channel Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Left/Main Column: Accordion FAQs */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
            
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden transition">
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-slate-900 hover:bg-slate-50/50 transition"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                  </button>
                  
                  <div className={`transition-all duration-200 ease-in-out overflow-hidden ${isOpen ? 'max-h-48 border-t border-slate-100' : 'max-h-0'}`}>
                    <p className="p-5 text-sm text-slate-600 leading-relaxed bg-slate-50/30">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Direct Contact Channel Sidebar */}
          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Still Stuck?</h3>
              <p className="text-sm text-slate-500 mt-1">Our localized support agents are active right now to assist you.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Call Toll-Free</p>
                  <p className="text-sm font-bold text-slate-900">1-800-ZAIN-WASH</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Live Web Chat</p>
                  <p className="text-sm font-bold text-blue-600 hover:underline cursor-pointer">Launch Assistant</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Digital Email Ticketing</p>
                  <p className="text-sm font-bold text-slate-900">support@zainwash.com</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-center">
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                ● Average Wait Time: &lt; 3 mins
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}