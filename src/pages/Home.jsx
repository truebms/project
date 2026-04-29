import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { LanguageProvider, useLanguage } from '../components/temurgen/LanguageContext';
import Header from '../components/temurgen/Header';
import Footer from '../components/temurgen/Footer';
import { ArrowRight, Shield, Activity, Building2, ChevronRight, Calendar, Play } from 'lucide-react';
import { LOGO_LIGHT } from '../components/temurgen/translations';
import { POSTS } from './BlogPosts';

function HomeContent() {
  const { t, lang } = useLanguage();
  const isTr = lang === 'tr';

  const sectors = [
    {
      icon: Shield,
      title: t.sectors.defense.title,
      sub: t.sectors.defense.sub,
      page: 'SectorDefense',
      img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop',
    },
    {
      icon: Activity,
      title: t.sectors.health.title,
      sub: t.sectors.health.sub,
      page: 'SectorHealth',
      img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80&auto=format&fit=crop',
    },
    {
      icon: Building2,
      title: t.sectors.industrial.title,
      sub: t.sectors.industrial.sub,
      page: 'SectorIndustrial',
      img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop',
    },
  ];

  const stats = [
    { label: t.home.stat1, sub: t.home.stat1sub },
    { label: t.home.stat2, sub: t.home.stat2sub },
    { label: t.home.stat3, sub: t.home.stat3sub },
    { label: t.home.stat4, sub: t.home.stat4sub },
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      <Header currentPage="Home" />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Engineering Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover object-center opacity-[0.40]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        </div>
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          {/* Logo Mark */}
          <div className="flex justify-center mb-12">
            <div className="relative">
              <div className="absolute -inset-12 bg-white/5 blur-3xl rounded-full" />
              <img
                src={LOGO_LIGHT}
                alt="Temurgen Teknoloji"
                className="relative h-52 md:h-72 lg:h-80 w-auto opacity-100 drop-shadow-[0_0_60px_rgba(255,255,255,0.3)]"
              />
            </div>
          </div>

          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-white/20 rounded-sm mb-10 text-xs text-gray-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span>
            Temurgen Teknoloji — Engineering Authority
          </div>

          {/* Hero Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none mb-6">
            <span className="block text-white">{t.home.heroTitle}</span>
            <span className="block text-white/40 mt-2">{t.home.heroTitle2}</span>
          </h1>

          {/* Hero Sub */}
          <p className="mt-8 text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light tracking-wide">
            {t.home.heroSub}
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={createPageUrl('Capabilities')}
              className="group flex items-center gap-3 bg-white text-black px-8 py-4 text-sm font-semibold tracking-widest hover:bg-gray-100 transition-colors"
            >
              {t.home.cta1}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to={createPageUrl('Process')}
              className="flex items-center gap-3 border border-white/20 text-white px-8 py-4 text-sm font-semibold tracking-widest hover:border-white/50 hover:bg-white/5 transition-all"
            >
              {t.home.cta2}
            </Link>
          </div>

          {/* Divider Line */}
          <div className="mt-20 flex items-center justify-center gap-4">
            <div className="h-px w-24 bg-white/10" />
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <div className="h-px w-24 bg-white/10" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"></div>
        </div>
      </section>

      {/* Power Message */}
      <section className="py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-4">Core Position</p>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                {t.home.powerMsg}
              </h2>
              {/* Engineering visual */}
              <div className="mt-10 relative overflow-hidden h-48">
                <img
                  src="https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=900&q=80&auto=format&fit=crop"
                  alt="Engineering precision"
                  className="w-full h-full object-cover opacity-40 [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
              </div>
            </div>
            <div className="border-l border-white/10 pl-16">
              <p className="text-gray-400 leading-relaxed text-lg">
                {t.home.powerSub}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
            {stats.map((s, i) => (
              <div
                key={i}
                className={`py-10 px-8 ${i < 3 ? 'border-r border-white/5' : ''} ${i >= 2 ? '' : ''}`}
              >
                <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">{s.sub}</p>
                <p className="text-lg font-semibold text-white">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16">
            <p className="text-xs text-gray-600 uppercase tracking-widest mb-4">{t.home.sectorTitle}</p>
            <h2 className="text-3xl md:text-4xl font-black text-white">{t.home.sectorSub}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
            {sectors.map((s, i) => {
              const Icon = s.icon;
              return (
                <Link
                  key={i}
                  to={createPageUrl(s.page)}
                  onClick={() => window.scrollTo(0, 0)}
                  className="group bg-black hover:bg-white/[0.02] transition-all overflow-hidden"
                >
                  {/* Sector Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="w-full h-full object-cover opacity-55 group-hover:opacity-70 group-hover:scale-105 [filter:grayscale(20%)] group-hover:[filter:grayscale(0%)] transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <Icon className="absolute bottom-4 left-4 w-6 h-6 text-white/50" />
                  </div>
                  {/* Content */}
                  <div className="p-10">
                    <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-6">{s.sub}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-600 group-hover:text-gray-400 transition-colors">
                      <span className="uppercase tracking-widest">{t.home.learnMore}</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-4">{isTr ? 'Son Haberler' : 'Latest News'}</p>
              <h2 className="text-3xl md:text-4xl font-black text-white">{isTr ? 'Blog & Haberler' : 'Blog & News'}</h2>
            </div>
            <Link
              to={createPageUrl('Blog')}
              onClick={() => window.scrollTo(0, 0)}
              className="hidden md:flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest hover:text-white transition-colors"
            >
              {isTr ? 'Tümünü Gör' : 'View All'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {POSTS.slice(0, 4).map(post => (
              <Link
                key={post.id}
                to={`${createPageUrl('Blog')}?postId=${post.id}`}
                className="bg-black group hover:bg-white/[0.02] transition-all"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={post.image}
                    alt=""
                    className="w-full h-full object-cover opacity-55 group-hover:opacity-70 [filter:grayscale(20%)] group-hover:[filter:grayscale(0%)] transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  {post.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 border border-white/30 flex items-center justify-center">
                        <Play className="w-3 h-3 text-white ml-0.5" />
                      </div>
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="text-xs text-gray-400 uppercase tracking-widest border border-white/15 bg-black/60 px-2 py-0.5">{post.tag}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-sm font-bold text-white leading-snug mb-3 line-clamp-2 group-hover:text-gray-100 transition-colors">
                    {isTr ? post.titleTr : post.titleEn}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.date).toLocaleDateString(isTr ? 'tr-TR' : 'en-GB', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-6 md:hidden">
            <Link
              to={createPageUrl('Blog')}
              onClick={() => window.scrollTo(0, 0)}
              className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest hover:text-white transition-colors"
            >
              {isTr ? 'Tümünü Gör' : 'View All'} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">Temurgen Teknoloji</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 max-w-2xl mx-auto leading-tight">
            {t.about.tagline}
          </h2>
          <Link
            to={createPageUrl('Contact')}
            onClick={() => window.scrollTo(0, 0)}
            className="inline-flex items-center gap-3 border border-white/20 text-white px-10 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300"
          >
            {t.nav.contact}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomeContent />
    </LanguageProvider>
  );
}