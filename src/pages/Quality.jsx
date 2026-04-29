import React from 'react';
import { LanguageProvider, useLanguage } from '../components/temurgen/LanguageContext';
import Header from '../components/temurgen/Header';
import Footer from '../components/temurgen/Footer';
import { GitBranch, FileCheck, Layers, Activity } from 'lucide-react';

function QualityContent() {
  const { t } = useLanguage();

  const pillarIcons = [FileCheck, Layers, GitBranch, Activity];

  return (
    <div className="bg-black text-white min-h-screen">
      <Header currentPage="Quality" />

      {/* Hero - Statement */}
      <section className="pt-36 pb-0 border-b border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24 relative z-10">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-8">Temurgen Teknoloji</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white max-w-5xl leading-tight">
            "{t.quality.title}"
          </h1>
          <div className="mt-10 flex items-center gap-4">
            <div className="h-px w-16 bg-white/20" />
            <span className="text-sm text-gray-600 uppercase tracking-widest">Temurgen Quality Commitment</span>
          </div>
        </div>
        {/* Quality visual */}
        <div className="relative h-64 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1600&q=75&auto=format&fit=crop"
            alt="Quality control precision"
            className="w-full h-full object-cover grayscale opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-24 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-20">
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">01 — {t.quality.traceability}</p>
              <h2 className="text-2xl font-black text-white mb-6">{t.quality.traceability}</h2>
              <p className="text-gray-400 leading-relaxed">{t.quality.traceabilityText}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">02 — {t.quality.documentation}</p>
              <h2 className="text-2xl font-black text-white mb-6">{t.quality.documentation}</h2>
              <p className="text-gray-400 leading-relaxed">{t.quality.documentationText}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">03 — {t.quality.control}</p>
              <h2 className="text-2xl font-black text-white mb-6">{t.quality.control}</h2>
              <p className="text-gray-400 leading-relaxed">{t.quality.controlText}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">04 — {t.quality.commitment}</p>
              <h2 className="text-2xl font-black text-white mb-6">{t.quality.commitment}</h2>
              <p className="text-gray-400 leading-relaxed">{t.quality.commitmentText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Pillars */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {t.quality.pillars.map((pillar, i) => {
              const Icon = pillarIcons[i] || FileCheck;
              return (
                <div key={i} className="bg-black p-10 hover:bg-white/[0.02] transition-all group">
                  <Icon className="w-8 h-8 text-white/20 group-hover:text-white/40 transition-colors mb-8" strokeWidth={1} />
                  <h3 className="text-base font-bold text-white mb-4">{pillar.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Signature Mark */}
      <section className="py-20 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-block border border-white/10 px-12 py-8">
            <p className="text-xs text-gray-700 uppercase tracking-widest mb-4">Technical Accountability</p>
            <div className="text-2xl font-black text-white/30 italic font-serif mb-4">Temurgen</div>
            <div className="h-px w-32 bg-white/10 mx-auto" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function Quality() {
  return (
    <LanguageProvider>
      <QualityContent />
    </LanguageProvider>
  );
}