import React from 'react';
import { LanguageProvider, useLanguage } from '../components/temurgen/LanguageContext';
import Header from '../components/temurgen/Header';
import Footer from '../components/temurgen/Footer';
import { Settings, Wrench, BarChart2, FileText, Factory, CheckSquare, Briefcase } from 'lucide-react';

function AboutContent() {
  const { t } = useLanguage();

  const capIcons = [Settings, Wrench, BarChart2, FileText, Factory, CheckSquare, Briefcase];

  const values = [
    { title: t.about.v1, text: t.about.v1t },
    { title: t.about.v2, text: t.about.v2t },
    { title: t.about.v3, text: t.about.v3t },
    { title: t.about.v4, text: t.about.v4t },
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      <Header currentPage="About" />

      {/* Hero */}
      <section className="pt-36 pb-0 border-b border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">Temurgen Teknoloji</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white max-w-4xl leading-tight mb-8">
            {t.about.title}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
            {t.about.sub}
          </p>
        </div>
        {/* Full-width hero image */}
        <div className="relative h-72 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=1600&q=80&auto=format&fit=crop"
            alt="Engineering workspace"
            className="w-full h-full object-cover opacity-40 [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>
      </section>

      {/* Vision */}
      <section className="py-24 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">01 — {t.about.vision}</p>
              <h2 className="text-3xl font-black text-white mb-8 leading-tight">{t.about.tagline}</h2>
              <p className="text-gray-400 leading-relaxed text-lg mb-10">
                {t.about.visionText}
              </p>
              <div className="relative h-52 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=900&q=80&auto=format&fit=crop"
                  alt="System design"
                  className="w-full h-full object-cover opacity-50 [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
            </div>
            <div className="border border-white/5 p-10">
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">02 — {t.about.approach}</p>
              <p className="text-gray-400 leading-relaxed text-lg">
                {t.about.approachText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Model */}
      <section className="py-24 border-b border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">03 — {t.about.model}</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-white/5">
            <div className="lg:col-span-2 p-12 border-r border-white/5">
              <h2 className="text-3xl font-black text-white mb-8">{t.about.model}</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                {t.about.modelText}
              </p>
            </div>
            <div className="p-12 flex flex-col justify-center gap-6">
              {['Design', 'Control', 'Verification', 'Delivery'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-px bg-white/20"></div>
                  <span className="text-sm text-gray-500 uppercase tracking-widest">{item}</span>
                </div>
              ))}
              <div className="mt-4 pt-6 border-t border-white/5">
                <span className="text-xs text-gray-600 uppercase tracking-widest">All stages — Temurgen</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-16">04 — {t.about.values}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {values.map((v, i) => (
              <div key={i} className="bg-black p-10">
                <div className="text-xs text-gray-700 mb-6 font-mono">0{i + 1}</div>
                <h3 className="text-lg font-bold text-white mb-4">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Capabilities */}
      <section className="py-24 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">05 — {t.capabilities.title}</p>
          <h2 className="text-3xl font-black text-white mb-4 leading-tight">{t.capabilities.title}</h2>
          <p className="text-gray-400 mb-16 max-w-2xl">{t.capabilities.sub}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-white/5">
            {t.capabilities.items.map((item, i) => {
              const Icon = capIcons[i] || Settings;
              return (
                <div key={i} className="bg-black p-10 hover:bg-white/[0.02] transition-all group">
                  <Icon className="w-8 h-8 text-white/20 group-hover:text-white/50 transition-colors mb-8" strokeWidth={1} />
                  <h3 className="text-base font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/5 mt-px">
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

export default function About() {
  return (
    <LanguageProvider>
      <AboutContent />
    </LanguageProvider>
  );
}