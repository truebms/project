import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from '../components/temurgen/LanguageContext';
import Header from '../components/temurgen/Header';
import Footer from '../components/temurgen/Footer';
import { ArrowRight, GitBranch, FileCheck, Layers, Activity } from 'lucide-react';

const STEP_IMAGES = [
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900&q=80&auto=format&fit=crop',
];

function BusinessModelContent() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('model');
  const [activeStep, setActiveStep] = useState(0);
  const pillarIcons = [FileCheck, Layers, GitBranch, Activity];

  const tabs = [
    { key: 'model', label: t.businessModel.title },
    { key: 'process', label: t.process.title },
    { key: 'quality', label: t.quality.title.length > 60 ? (t.quality.title.substring(0, 40) + '…') : t.quality.title },
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      <Header currentPage="BusinessModel" />

      {/* Hero */}
      <section className="pt-36 pb-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">Temurgen Teknoloji</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white max-w-4xl leading-tight mb-8">
            {t.businessModel.title}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
            {t.businessModel.sub}
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="border-b border-white/5 sticky top-[64px] z-40 bg-black/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex gap-0 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => { setActiveTab(tab.key); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`flex-shrink-0 px-8 py-5 text-xs uppercase tracking-widest border-b-2 transition-all ${
                  activeTab === tab.key ? 'border-white text-white' : 'border-transparent text-gray-500 hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tab: İş Modeli ── */}
      {activeTab === 'model' && (
        <>
          <section className="py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5">
                {t.businessModel.steps.map((step, i) => (
                  <div key={i} className="bg-black p-12 relative group hover:bg-white/[0.02] transition-all">
                    <div className="flex items-start gap-6 mb-6">
                      <span className="text-3xl font-black text-white/10 font-mono">0{i + 1}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-2 h-2 rounded-full bg-white/40"></div>
                          <h3 className="text-lg font-bold text-white">{step.title}</h3>
                        </div>
                        <p className="text-gray-500 leading-relaxed text-sm">{step.desc}</p>
                      </div>
                    </div>
                    {i % 2 === 0 && i < t.businessModel.steps.length - 2 && (
                      <div className="absolute bottom-0 right-12 translate-y-1/2 z-10">
                        <ArrowRight className="w-4 h-4 text-white/10" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="relative h-60 overflow-hidden border-y border-white/5">
            <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1600&q=75&auto=format&fit=crop" alt="" className="w-full h-full object-cover opacity-20 [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-300" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
          </section>

          <section className="py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="border border-white/10 p-16 text-center">
                <p className="text-xs text-gray-600 uppercase tracking-widest mb-8">{t.businessModel.authority}</p>
                <h2 className="text-3xl md:text-4xl font-black text-white max-w-3xl mx-auto leading-tight">
                  "{t.businessModel.authorityText}"
                </h2>
                <div className="mt-10 flex items-center justify-center gap-4">
                  <div className="h-px w-16 bg-white/10" />
                  <span className="text-xs text-gray-700 uppercase tracking-widest">Temurgen Teknoloji</span>
                  <div className="h-px w-16 bg-white/10" />
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── Tab: Operasyonel Süreç ── */}
      {activeTab === 'process' && (
        <>
          <section className="py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed mb-16">{t.process.sub}</p>
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                <div className="lg:col-span-2 border-r border-white/5">
                  {t.process.steps.map((step, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveStep(i)}
                      className={`w-full flex items-center gap-6 p-8 text-left border-b border-white/5 transition-all ${activeStep === i ? 'bg-white/5' : 'hover:bg-white/[0.02]'}`}
                    >
                      <span className={`text-2xl font-black font-mono transition-colors ${activeStep === i ? 'text-white' : 'text-white/15'}`}>{step.num}</span>
                      <div>
                        <h3 className={`font-semibold text-sm transition-colors ${activeStep === i ? 'text-white' : 'text-gray-500'}`}>{step.title}</h3>
                        {activeStep === i && (
                          <div className="mt-1 flex items-center gap-2">
                            <div className="w-6 h-px bg-white/30" />
                            <span className="text-xs text-gray-600 uppercase tracking-widest">Temurgen</span>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="lg:col-span-3 flex flex-col min-h-96">
                  <div className="relative h-52 overflow-hidden flex-shrink-0">
                    <img
                      src={STEP_IMAGES[activeStep] || STEP_IMAGES[0]}
                      alt=""
                      className="w-full h-full object-cover opacity-30 [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
                    <div className="absolute top-4 left-4 text-6xl font-black text-white/10 font-mono">
                      {t.process.steps[activeStep]?.num}
                    </div>
                  </div>
                  <div className="p-10 flex flex-col justify-center flex-1">
                    <h2 className="text-3xl font-black text-white mb-6">{t.process.steps[activeStep]?.title}</h2>
                    <p className="text-gray-400 leading-relaxed text-lg">{t.process.steps[activeStep]?.desc}</p>
                    <div className="mt-8 pt-6 border-t border-white/5">
                      <span className="text-xs text-gray-700 uppercase tracking-widest">Technical Control: Temurgen Engineering Authority</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 border-t border-white/5 bg-white/[0.01]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="flex flex-wrap items-center gap-0">
                {t.process.steps.map((step, i) => (
                  <React.Fragment key={i}>
                    <div className="flex items-center gap-3 py-3 px-4">
                      <span className="text-xs font-mono text-gray-700">{step.num}</span>
                      <span className="text-xs text-gray-500 uppercase tracking-wide">{step.title}</span>
                    </div>
                    {i < t.process.steps.length - 1 && <div className="w-6 h-px bg-white/10" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── Tab: Kalite & Sorumluluk ── */}
      {activeTab === 'quality' && (
        <>
          <section className="pt-16 pb-0 border-b border-white/5 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24 relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-white max-w-5xl leading-tight">
                "{t.quality.title}"
              </h2>
              <div className="mt-10 flex items-center gap-4">
                <div className="h-px w-16 bg-white/20" />
                <span className="text-sm text-gray-600 uppercase tracking-widest">Temurgen Quality Commitment</span>
              </div>
            </div>
            <div className="relative h-64 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1600&q=75&auto=format&fit=crop" alt="" className="w-full h-full object-cover opacity-30 [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-300" />
              <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
            </div>
          </section>

          <section className="py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-20">
                <div>
                  <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">01 — {t.quality.traceability}</p>
                  <h3 className="text-2xl font-black text-white mb-6">{t.quality.traceability}</h3>
                  <p className="text-gray-400 leading-relaxed">{t.quality.traceabilityText}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">02 — {t.quality.documentation}</p>
                  <h3 className="text-2xl font-black text-white mb-6">{t.quality.documentation}</h3>
                  <p className="text-gray-400 leading-relaxed">{t.quality.documentationText}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                <div>
                  <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">03 — {t.quality.control}</p>
                  <h3 className="text-2xl font-black text-white mb-6">{t.quality.control}</h3>
                  <p className="text-gray-400 leading-relaxed">{t.quality.controlText}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">04 — {t.quality.commitment}</p>
                  <h3 className="text-2xl font-black text-white mb-6">{t.quality.commitment}</h3>
                  <p className="text-gray-400 leading-relaxed">{t.quality.commitmentText}</p>
                </div>
              </div>
            </div>
          </section>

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

          <section className="py-20 border-t border-white/5 bg-white/[0.01]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
              <div className="inline-block border border-white/10 px-12 py-8">
                <p className="text-xs text-gray-700 uppercase tracking-widest mb-4">Technical Accountability</p>
                <div className="text-2xl font-black text-white/30 italic font-serif mb-4">Temurgen</div>
                <div className="h-px w-32 bg-white/10 mx-auto" />
              </div>
            </div>
          </section>
        </>
      )}

      <Footer />
    </div>
  );
}

export default function BusinessModel() {
  return (
    <LanguageProvider>
      <BusinessModelContent />
    </LanguageProvider>
  );
}