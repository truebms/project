import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { LanguageProvider, useLanguage } from '../components/temurgen/LanguageContext';
import Header from '../components/temurgen/Header';
import Footer from '../components/temurgen/Footer';
import { Building2, ArrowRight } from 'lucide-react';

function SectorIndustrialContent() {
  const { t } = useLanguage();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const s = t.sectors.industrial;

  return (
    <div className="bg-black text-white min-h-screen">
      <Header currentPage="SectorIndustrial" />

      {/* Hero */}
      <section className="pt-36 pb-24 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=70&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-[0.15] [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Link to={createPageUrl('Home')} className="text-xs text-gray-700 uppercase tracking-widest hover:text-gray-500 transition-colors">Temurgen</Link>
            <span className="text-gray-700">/</span>
            <span className="text-xs text-gray-600 uppercase tracking-widest">{t.nav.sectors}</span>
          </div>
          <Building2 className="w-12 h-12 text-white/15 mb-8" strokeWidth={1} />
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white max-w-4xl leading-tight mb-8">
            {s.title}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
            {s.sub}
          </p>
        </div>
      </section>

      {/* Description */}
      <section className="py-24 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div>
              <p className="text-gray-400 leading-relaxed text-lg mb-10">{s.desc}</p>
              <div className="relative h-52 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80&auto=format&fit=crop"
                  alt="Industrial systems"
                  className="w-full h-full object-cover opacity-55 [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
            </div>
            <div className="space-y-0 border border-white/5">
              {s.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4 px-8 py-5 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-all">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/30 flex-shrink-0" />
                  <span className="text-sm text-gray-400">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section className="py-24 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-12">Engineering Principles</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
            {[
              { title: 'Structural Integrity', desc: 'Load analysis and structural verification against design lifetime requirements.' },
              { title: 'Safety Engineering', desc: 'Risk-based design approach ensuring safe operation across all operating conditions.' },
              { title: 'Performance Durability', desc: 'Long-term performance validation through simulation and empirical testing.' },
            ].map((item, i) => (
              <div key={i} className="bg-black p-10">
                <div className="text-xs font-mono text-gray-700 mb-6">0{i + 1}</div>
                <h3 className="text-lg font-bold text-white mb-4">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Ready to engage?</p>
            <h2 className="text-2xl font-black text-white">Industrial Systems Inquiry</h2>
          </div>
          <Link
            to={createPageUrl('Contact')}
            onClick={() => window.scrollTo(0, 0)}
            className="group flex items-center gap-3 bg-white text-black px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors whitespace-nowrap"
          >
            {t.nav.contact}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function SectorIndustrial() {
  return (
    <LanguageProvider>
      <SectorIndustrialContent />
    </LanguageProvider>
  );
}