import React from 'react';
import { LanguageProvider, useLanguage } from '../components/temurgen/LanguageContext';
import Header from '../components/temurgen/Header';
import Footer from '../components/temurgen/Footer';
import { Settings, Wrench, BarChart2, FileText, Factory, CheckSquare, Briefcase } from 'lucide-react';

function CapabilitiesContent() {
  const { t } = useLanguage();

  const icons = [Settings, Wrench, BarChart2, FileText, Factory, CheckSquare, Briefcase];

  return (
    <div className="bg-black text-white min-h-screen">
      <Header currentPage="Capabilities" />

      {/* Hero */}
      <section className="pt-36 pb-20 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&q=70&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover grayscale opacity-[0.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">Temurgen Teknoloji</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white max-w-4xl leading-tight mb-8">
            {t.capabilities.title}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
            {t.capabilities.sub}
          </p>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-white/5">
            {t.capabilities.items.map((item, i) => {
              const Icon = icons[i] || Settings;
              return (
                <div key={i} className="bg-black p-10 hover:bg-white/[0.02] transition-all group">
                  <Icon className="w-8 h-8 text-white/20 group-hover:text-white/50 transition-colors mb-8" strokeWidth={1} />
                  <h3 className="text-base font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
            {/* Last item - span full width on certain breakpoints */}
            <div className="bg-black p-10 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl font-black text-white/5 mb-4">07</div>
                <p className="text-xs text-gray-700 uppercase tracking-widest">Core Capabilities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Visual Band */}
      <section className="relative h-56 overflow-hidden border-y border-white/5">
        <img
          src="https://images.unsplash.com/photo-1565515636254-6fc0b5960f36?w=1600&q=75&auto=format&fit=crop"
          alt="Precision manufacturing"
          className="w-full h-full object-cover grayscale opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs text-gray-600 uppercase tracking-widest">Precision. Control. Authority.</span>
        </div>
      </section>

      {/* Approach Statement */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/5">
            {[
              { label: 'Critical Tolerance', desc: 'Precision within defined specification limits.' },
              { label: 'Traceability', desc: 'Every decision documented and auditable.' },
              { label: 'Engineering Authority', desc: 'Full technical ownership from design to delivery.' },
            ].map((item, i) => (
              <div key={i} className="bg-black p-10">
                <div className="w-8 h-px bg-white/20 mb-6" />
                <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wide">{item.label}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function Capabilities() {
  return (
    <LanguageProvider>
      <CapabilitiesContent />
    </LanguageProvider>
  );
}