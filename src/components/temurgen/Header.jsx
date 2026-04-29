import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage, LANGUAGES } from './LanguageContext';
import { ChevronDown, Menu, X, Globe } from 'lucide-react';
import { LOGO_LIGHT } from './translations';

export default function Header({ currentPage }) {
  const { t, lang, setLang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (e, url) => {
    e.preventDefault();
    if (location.pathname === url || location.pathname === url + '/') {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
      navigate(url);
    }
  };
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const sectorsRef = useRef(null);
  const langRef = useRef(null);
  const isHome = location.pathname === '/' || location.pathname === '/Home';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (sectorsRef.current && !sectorsRef.current.contains(e.target)) setSectorsOpen(false);
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navItems = [
  { label: t.nav.home, page: 'Home' },
  { label: t.nav.about, page: 'About' },
  { label: t.nav.businessModel, page: 'BusinessModel' },
  { label: t.nav.blog || 'Blog & Haberler', page: 'Blog' },
  { label: t.nav.contact, page: 'Contact' }];


  const sectorItems = [
  { label: t.nav.defense, page: 'SectorDefense' },
  { label: t.nav.health, page: 'SectorHealth' },
  { label: t.nav.industrial, page: 'SectorIndustrial' }];


  const currentLang = LANGUAGES.find((l) => l.code === lang);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${(!isHome || scrolled || mobileOpen) ? 'bg-black/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <Link to={createPageUrl('Home')} onClick={() => window.scrollTo(0,0)} className="flex items-center gap-3 group">
            <img src="https://media.base44.com/images/public/699b3e54916269b7105e3421/919fb0724_TEMURGEN_LOGO_L1.png" alt="Temurgen Teknoloji" className="h-10 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
            <a
              key={item.page}
              href={createPageUrl(item.page)}
              onClick={(e) => handleNavClick(e, createPageUrl(item.page))}
              className={`px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
              currentPage === item.page ? 'text-white' : 'text-gray-400 hover:text-white'}`
              }>
              
                {item.label}
              </a>
            )}

            {/* Sectors Dropdown */}
            <div className="relative" ref={sectorsRef}>
              <button
                onClick={() => setSectorsOpen(!sectorsOpen)}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                ['SectorDefense', 'SectorHealth', 'SectorIndustrial'].includes(currentPage) ? 'text-white' : 'text-gray-400 hover:text-white'}`
                }>
                
                {t.nav.sectors}
                <ChevronDown className={`w-4 h-4 transition-transform ${sectorsOpen ? 'rotate-180' : ''}`} />
              </button>
              {sectorsOpen &&
              <div className="absolute top-full left-0 mt-1 w-64 bg-[#0a0a0a] border border-white/10 rounded-sm shadow-2xl">
                  {sectorItems.map((item) =>
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  onClick={() => setSectorsOpen(false)}
                  className="block px-4 py-3 text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                  
                      {item.label}
                    </Link>
                )}
                </div>
              }
            </div>
          </nav>

          {/* Right: Lang + Mobile */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors border border-white/10 hover:border-white/30 rounded-sm">
                
                <Globe className="w-4 h-4" />
                <span className="hidden sm:block">{currentLang?.flag} {currentLang?.code.toUpperCase()}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              {langOpen &&
              <div className="absolute top-full right-0 mt-1 w-44 bg-[#0a0a0a] border border-white/10 rounded-sm shadow-2xl z-50">
                  {LANGUAGES.map((l) =>
                <button
                  key={l.code}
                  onClick={() => {setLang(l.code);setLangOpen(false);}}
                  className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm text-left transition-colors border-b border-white/5 last:border-0 ${
                  lang === l.code ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`
                  }>
                  
                      <span>{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                )}
                </div>
              }
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors">
              
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen &&
      <div className="lg:hidden bg-black border-t border-white/10">
          <div className="px-6 py-4 space-y-1">
            {navItems.map((item) =>
          <a
            key={item.page}
            href={createPageUrl(item.page)}
            onClick={(e) => {handleNavClick(e, createPageUrl(item.page));setMobileOpen(false);}}
            className="block px-3 py-3 text-sm text-gray-400 hover:text-white transition-colors border-b border-white/5 cursor-pointer">
            
                {item.label}
              </a>
          )}
            <div className="pt-2">
              <p className="px-3 py-2 text-xs text-gray-600 uppercase tracking-widest">{t.nav.sectors}</p>
              {sectorItems.map((item) =>
            <Link
              key={item.page}
              to={createPageUrl(item.page)}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 text-sm text-gray-400 hover:text-white transition-colors border-b border-white/5 pl-6">
              
                  — {item.label}
                </Link>
            )}
            </div>
          </div>
        </div>
      }
    </header>);

}