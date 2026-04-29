import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from '../components/temurgen/LanguageContext';
import Header from '../components/temurgen/Header';
import Footer from '../components/temurgen/Footer';

function ProcessContent() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="bg-black text-white min-h-screen">
      <Header currentPage="Process" />

      {/* Hero */}
      <section className="pt-36 pb-20 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1609605885897-d8c5c8e3843b?w=1600&q=70&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover grayscale opacity-[0.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">Temurgen Teknoloji</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white max-w-4xl leading-tight mb-8">
            {t.process.title}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
            {t.process.sub}
          </p>
        </div>
      </section>

      {/* Timeline Interactive */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
            {/* Step Numbers - Left Panel */}
            <div className="lg:col-span-2 border-r border-white/5">
              {t.process.steps.map((step, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`w-full flex items-center gap-6 p-8 text-left border-b border-white/5 transition-all ${
                    activeStep === i ? 'bg-white/5' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <span className={`text-2xl font-black font-mono transition-colors ${
                    activeStep === i ? 'text-white' : 'text-white/15'
                  }`}>{step.num}</span>
                  <div>
                    <h3 className={`font-semibold text-sm transition-colors ${
                      activeStep === i ? 'text-white' : 'text-gray-500'
                    }`}>{step.title}</h3>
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

            {/* Detail - Right Panel */}
            <div className="lg:col-span-3 flex flex-col min-h-96">
              {/* Step Visual */}
              {(() => {
                const stepImages = [
                  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80&auto=format&fit=crop', // 01 - needs analysis / whiteboard meeting
                  'https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=900&q=80&auto=format&fit=crop', // 02 - concept design / blueprints
                  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900&q=80&auto=format&fit=crop', // 03 - detail engineering / cad
                  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900&q=80&auto=format&fit=crop', // 04 - production planning / factory floor
                  'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=900&q=80&auto=format&fit=crop', // 05 - partner production / CNC machining
                  'https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=900&q=80&auto=format&fit=crop', // 06 - quality audit / precision measurement
                  'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=900&q=80&auto=format&fit=crop', // 07 - final verification / testing
                  'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900&q=80&auto=format&fit=crop', // 08 - delivery / handover
                ];
                return (
                  <div className="relative h-52 overflow-hidden flex-shrink-0">
                    <img
                      key={activeStep}
                      src={stepImages[activeStep] || stepImages[0]}
                      alt=""
                      className="w-full h-full object-cover grayscale opacity-30 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
                    <div className="absolute top-4 left-4 text-6xl font-black text-white/10 font-mono">
                      {t.process.steps[activeStep]?.num}
                    </div>
                  </div>
                );
              })()}
              <div className="p-10 flex flex-col justify-center flex-1">
                <h2 className="text-3xl font-black text-white mb-6">
                  {t.process.steps[activeStep]?.title}
                </h2>
                <p className="text-gray-400 leading-relaxed text-lg">
                  {t.process.steps[activeStep]?.desc}
                </p>
                <div className="mt-8 pt-6 border-t border-white/5">
                  <span className="text-xs text-gray-700 uppercase tracking-widest">
                    Technical Control: Temurgen Engineering Authority
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Steps Summary */}
      <section className="py-16 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-0">
            {t.process.steps.map((step, i) => (
              <React.Fragment key={i}>
                <div className="flex items-center gap-3 py-3 px-4">
                  <span className="text-xs font-mono text-gray-700">{step.num}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">{step.title}</span>
                </div>
                {i < t.process.steps.length - 1 && (
                  <div className="w-6 h-px bg-white/10" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function Process() {
  return (
    <LanguageProvider>
      <ProcessContent />
    </LanguageProvider>
  );
}