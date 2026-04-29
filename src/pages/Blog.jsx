import React, { useState, useEffect, useRef } from 'react';
import { LanguageProvider, useLanguage } from '../components/temurgen/LanguageContext';
import { POSTS as STATIC_POSTS } from './BlogPosts';
import { base44 } from '@/api/base44Client';
import Header from '../components/temurgen/Header';
import Footer from '../components/temurgen/Footer';
import { Calendar, ArrowRight, Play, ArrowLeft, Tag } from 'lucide-react';

const CATEGORIES = [
  { key: 'all', labelTr: 'Tümü', labelEn: 'All' },
  { key: 'defense', labelTr: 'Savunma Sanayi', labelEn: 'Defense' },
  { key: 'health', labelTr: 'Sağlık Teknolojileri', labelEn: 'Health Technologies' },
  { key: 'industrial', labelTr: 'Endüstriyel & Yapısal', labelEn: 'Industrial & Structural' },
];

function PostDetail({ post, isTr, formatDate, onBack, onSelect, allPosts }) {
  useEffect(() => {
    const seoTitle = isTr ? (post.seoTitleTr || post.titleTr) : (post.seoTitleEn || post.titleEn);
    const seoDesc = isTr ? (post.seoDescTr || post.excerptTr || post.contentTr || '') : (post.seoDescEn || post.excerptEn || post.contentEn || '');
    const prevTitle = document.title;
    document.title = seoTitle + ' | Temurgen Teknoloji';
    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (!metaDesc) { metaDesc = document.createElement('meta'); metaDesc.name = 'description'; document.head.appendChild(metaDesc); }
    metaDesc.setAttribute('content', seoDesc.slice(0, 160));
    if (post.seoKeywords) {
      let metaKw = document.querySelector('meta[name="keywords"]');
      if (!metaKw) { metaKw = document.createElement('meta'); metaKw.name = 'keywords'; document.head.appendChild(metaKw); }
      metaKw.setAttribute('content', post.seoKeywords);
    }
    return () => {
      document.title = prevTitle;
      if (metaDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [post, isTr]);
  return (
    <div className="bg-black text-white min-h-screen">
      <section className="relative h-80 md:h-[480px] overflow-hidden">
        <img src={post.image} alt="" className="w-full h-full object-cover opacity-60 [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-300" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        {post.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 border border-white/40 flex items-center justify-center">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs text-gray-400 uppercase tracking-widest mb-8 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {isTr ? 'Geri Dön' : 'Go Back'}
          </button>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs text-gray-400 uppercase tracking-widest border border-white/15 px-3 py-1">{post.tag}</span>
            {post.type === 'video' && <span className="text-xs text-gray-500 uppercase tracking-widest">● Video</span>}
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight max-w-4xl">
            {isTr ? post.titleTr : post.titleEn}
          </h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex items-center gap-3 text-xs text-gray-600 mb-12 pb-8 border-b border-white/5">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(post.date)}</span>
          <span className="text-white/10">—</span>
          <Tag className="w-4 h-4" />
          <span className="uppercase tracking-widest">{post.tag}</span>
        </div>
        <div className="space-y-6 text-gray-300 text-base leading-relaxed mb-12">
          {(isTr ? (post.contentTr || post.excerptTr) : (post.contentEn || post.excerptEn) || '').split('\n').filter(Boolean).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-white/5">
          <button
            onClick={onBack}
            className="group flex items-center gap-3 text-sm text-white uppercase tracking-widest hover:gap-4 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            {isTr ? 'Tüm Haberler' : 'All Posts'}
          </button>
        </div>
      </section>

      {/* Other posts */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 pb-24">
        <p className="text-xs text-gray-600 uppercase tracking-widest mb-8">{isTr ? 'Diğer Haberler' : 'Other Posts'}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
          {(allPosts || []).filter(p => p.id !== post.id).slice(0, 3).map(other => (
            <div
              key={other.id}
              onClick={() => onSelect(other)}
              className="bg-black cursor-pointer group hover:bg-white/[0.02] transition-all"
            >
              <div className="relative h-36 overflow-hidden">
                <img src={other.image} alt="" className="w-full h-full object-cover opacity-55 group-hover:opacity-80 [filter:grayscale(20%)] group-hover:[filter:grayscale(0%)] transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                {other.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 border border-white/30 flex items-center justify-center">
                      <Play className="w-3 h-3 text-white ml-0.5" />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-6">
                <span className="text-xs text-gray-600 uppercase tracking-widest border border-white/10 px-2 py-0.5 mb-3 inline-block">{other.tag}</span>
                <h4 className="text-sm font-bold text-white leading-snug mb-3 group-hover:text-gray-100 transition-colors line-clamp-2">
                  {isTr ? other.titleTr : other.titleEn}
                </h4>
                <div className="flex items-center gap-2 text-xs text-gray-700">
                  <Calendar className="w-3 h-3" />
                  {formatDate(other.date)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function BlogContent() {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState(null);
  const [allPosts, setAllPosts] = useState(STATIC_POSTS);
  const featuredRef = useRef(null);

  useEffect(() => {
    // Önce statik postlarda ara — anında aç
    const params = new URLSearchParams(window.location.search);
    const postId = params.get('postId');
    if (postId) {
      const found = STATIC_POSTS.find(p => String(p.id) === postId);
      if (found) { setSelectedPost(found); window.scrollTo(0, 0); }
    }

    // DB'yi arka planda yükle
    base44.entities.BlogPost.list('-date', 100).then(dbPosts => {
      const published = dbPosts.filter(p => p.published !== false);
      const dbTitles = new Set(published.map(p => p.titleTr));
      const filteredStatic = STATIC_POSTS.filter(p => !dbTitles.has(p.titleTr));
      const merged = [...published, ...filteredStatic];
      setAllPosts(merged);

      // DB'de daha güncel versiyonu varsa güncelle
      if (postId) {
        const found = merged.find(p => String(p.id) === postId);
        if (found) setSelectedPost(found);
      }
    }).catch(() => {});
  }, []);

  const isTr = lang === 'tr';

  const handleCategoryChange = (key) => {
    setActiveCategory(key);
    setTimeout(() => {
      if (featuredRef.current) {
        const top = featuredRef.current.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 0);
  };

  const filtered = allPosts
    .filter(p => activeCategory === 'all' || p.category === activeCategory)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const featured = filtered[0];
  const rest = filtered.slice(1);

  if (selectedPost) {
    return (
      <>
        <Header currentPage="Blog" />
        <PostDetail post={selectedPost} isTr={isTr} formatDate={formatDate} onBack={() => setSelectedPost(null)} onSelect={(p) => { setSelectedPost(p); window.scrollTo(0,0); }} allPosts={allPosts} />
        <Footer />
      </>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">
      <Header currentPage="Blog" />

      {/* Hero */}
      <section className="pt-36 pb-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">Temurgen Teknoloji</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white max-w-4xl leading-tight mb-8">
            {isTr ? 'Blog & Haberler' : 'Blog & News'}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
            {isTr
              ? 'Mühendislik dünyasından haberler, teknik analizler ve sektörel değerlendirmeler.'
              : 'News from the engineering world, technical analyses, and sector evaluations.'}
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="border-b border-white/5 sticky top-[64px] z-40 bg-black/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-0 overflow-x-auto">
            {CATEGORIES.map(cat => (
              <button
                key={cat.key}
                onClick={() => handleCategoryChange(cat.key)}
                className={`flex-shrink-0 px-6 py-5 text-xs uppercase tracking-widest border-b-2 transition-all ${
                  activeCategory === cat.key
                    ? 'border-white text-white'
                    : 'border-transparent text-gray-500 hover:text-gray-300'
                }`}
              >
                {isTr ? cat.labelTr : cat.labelEn}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featured && (
        <section ref={featuredRef} className="py-16 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="text-xs text-gray-600 uppercase tracking-widest mb-8">{isTr ? 'Öne Çıkan' : 'Featured'}</p>
            <div
              className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/5 cursor-pointer"
              onClick={() => { setSelectedPost(featured); window.scrollTo(0, 0); }}
            >
              <div className="relative h-72 lg:h-auto overflow-hidden">
                <img
                  src={featured.image}
                  alt=""
                  className="w-full h-full object-cover opacity-70 [filter:grayscale(20%)] hover:[filter:grayscale(0%)] transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
                {featured.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 border border-white/40 flex items-center justify-center">
                      <Play className="w-6 h-6 text-white ml-1" />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs text-gray-600 uppercase tracking-widest border border-white/10 px-3 py-1">{featured.tag}</span>
                    {featured.type === 'video' && (
                      <span className="text-xs text-gray-600 uppercase tracking-widest">● Video</span>
                    )}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-white leading-tight mb-6">
                    {isTr ? featured.titleTr : featured.titleEn}
                  </h2>
                  <p className="text-gray-400 leading-relaxed text-sm line-clamp-4">
                    {isTr ? (featured.contentTr || featured.excerptTr) : (featured.contentEn || featured.excerptEn)}
                  </p>
                </div>
                <div className="mt-10 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(featured.date)}
                  </div>
                  <button className="group flex items-center gap-2 text-xs text-white uppercase tracking-widest hover:gap-3 transition-all">
                    {isTr ? 'Devamını Oku' : 'Read More'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Grid */}
      {rest.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
              {rest.map(post => (
                <div key={post.id} className="bg-black group hover:bg-white/[0.02] transition-all cursor-pointer" onClick={() => { setSelectedPost(post); window.scrollTo(0, 0); }}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt=""
                      className="w-full h-full object-cover opacity-55 group-hover:opacity-80 [filter:grayscale(20%)] group-hover:[filter:grayscale(0%)] transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    {post.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 border border-white/30 flex items-center justify-center">
                          <Play className="w-4 h-4 text-white ml-0.5" />
                        </div>
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="text-xs text-gray-400 uppercase tracking-widest border border-white/15 bg-black/60 px-2 py-1">
                        {post.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-base font-bold text-white leading-tight mb-4 group-hover:text-gray-100 transition-colors">
                      {isTr ? post.titleTr : post.titleEn}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-6 line-clamp-3">
                      {isTr ? (post.contentTr || post.excerptTr) : (post.contentEn || post.excerptEn)}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-gray-700">
                        <Calendar className="w-3 h-3" />
                        {formatDate(post.date)}
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <section className="py-32 text-center">
          <p className="text-gray-600 text-sm uppercase tracking-widest">
            {isTr ? 'Bu kategoride henüz içerik yok.' : 'No content in this category yet.'}
          </p>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default function Blog() {
  return (
    <LanguageProvider>
      <BlogContent />
    </LanguageProvider>
  );
}