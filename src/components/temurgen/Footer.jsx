import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from './LanguageContext';
import { Linkedin, Instagram, Facebook, Youtube, Twitter } from 'lucide-react';
import { LOGO_LIGHT } from './translations';

export default function Footer() {
  const { t } = useLanguage();

  const pages = [
    { label: t.nav.home, page: 'Home' },
    { label: t.nav.about, page: 'About' },
    { label: t.nav.businessModel, page: 'BusinessModel' },
    { label: t.nav.blog || 'Blog & Haberler', page: 'Blog' },
    { label: t.nav.contact, page: 'Contact' },
  ];

  const sectors = [
    { label: t.nav.defense, page: 'SectorDefense' },
    { label: t.nav.health, page: 'SectorHealth' },
    { label: t.nav.industrial, page: 'SectorIndustrial' },
  ];

  return (
    <footer className="bg-[#050505] border-t border-white/10 mt-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <img src={LOGO_LIGHT} alt="Temurgen Teknoloji" className="h-12 w-auto mb-6" />
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white/60 animate-pulse"></div>
              <span className="text-xs text-gray-600 tracking-widest uppercase">Operational</span>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-4">{t.footer.pages}</h4>
            <ul className="space-y-2">
              {pages.map(item => (
                <li key={item.page}>
                  <Link
                    to={createPageUrl(item.page)}
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors */}
          <div>
            <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-4">{t.footer.sectors}</h4>
            <ul className="space-y-2">
              {sectors.map(item => (
                <li key={item.page}>
                  <Link
                    to={createPageUrl(item.page)}
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-12 mb-8 flex items-center gap-5">
          {[
            { icon: Linkedin, href: '/' },
            { icon: Instagram, href: '/' },
            { icon: Facebook, href: '/' },
            { icon: Youtube, href: '/' },
            { icon: Twitter, href: '/' },
          ].map(({ icon: Icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer"
              className="text-gray-600 hover:text-white transition-colors">
              <Icon className="w-5 h-5" strokeWidth={1.5} />
            </a>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-700">
            © {new Date().getFullYear()} Temurgen Teknoloji. {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-gray-700 tracking-widest uppercase">TR-MHD-2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}