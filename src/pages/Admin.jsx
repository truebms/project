import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import BlogManager from './admin/BlogManager';
import MessagesManager from './admin/MessagesManager';
import MediaManager from './admin/MediaManager';
import CodeGuide from './admin/CodeGuide';
import { FileText, Image, Code, LogOut, Lock, Menu, X, Mail } from 'lucide-react';

const TABS = [
  { id: 'messages', label: 'Mesajlar', icon: Mail },
  { id: 'blog', label: 'Blog & Haberler', icon: FileText },
  { id: 'media', label: 'Medya Arşivi', icon: Image },
  { id: 'code', label: 'Kod Rehberi', icon: Code },
];

export default function Admin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('messages');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    base44.auth.me().then(u => {
      setUser(u);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-white/10 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 border border-white/10 flex items-center justify-center mx-auto mb-8">
            <Lock className="w-6 h-6 text-white/20" />
          </div>
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Erişim Reddedildi</p>
          <p className="text-white font-bold text-xl mb-3">Yönetici Girişi Gerekli</p>
          <p className="text-gray-600 text-sm leading-relaxed mb-10">Bu sayfaya sadece yönetici rolündeki kullanıcılar erişebilir.</p>
          <button
            onClick={() => base44.auth.redirectToLogin('/Admin')}
            className="px-8 py-4 bg-white text-black text-xs font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors"
          >
            Giriş Yap
          </button>
        </div>
      </div>
    );
  }

  const ActiveComp = activeTab === 'messages' ? MessagesManager : activeTab === 'blog' ? BlogManager : activeTab === 'media' ? MediaManager : CodeGuide;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Top Bar — matches site header style */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/10 h-16 flex items-center px-6 lg:px-8">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-1 text-gray-500 hover:text-white transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-3">
              <img
                src="https://media.base44.com/images/public/699b3e54916269b7105e3421/919fb0724_TEMURGEN_LOGO_L1.png"
                alt="Temurgen"
                className="h-7 w-auto opacity-80"
              />
              <div className="hidden sm:block w-px h-4 bg-white/10" />
              <span className="hidden sm:block text-xs text-gray-600 uppercase tracking-widest">Admin Panel</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block text-right">
              <p className="text-xs text-gray-500">{user.email}</p>
              <p className="text-xs text-gray-700 uppercase tracking-widest">{user.role}</p>
            </div>
            <div className="w-px h-6 bg-white/10 hidden md:block" />
            <button
              onClick={() => base44.auth.logout('/')}
              className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:block">Çıkış</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 pt-16">
        {/* Sidebar */}
        <aside className={`
          fixed lg:static top-16 left-0 bottom-0 z-40 w-60 bg-black border-r border-white/5
          flex flex-col flex-shrink-0 transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <nav className="flex-1 py-8 px-4 space-y-0.5">
            <p className="text-xs text-gray-700 uppercase tracking-widest px-4 mb-4">Modüller</p>
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-all border-l-2 ${
                    activeTab === tab.id
                      ? 'border-white text-white bg-white/5'
                      : 'border-transparent text-gray-500 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/5">
            <a
              href="/"
              className="flex items-center gap-2 px-4 py-2 text-xs text-gray-700 hover:text-white transition-colors uppercase tracking-widest"
            >
              ← Siteye Dön
            </a>
          </div>
        </aside>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-auto min-h-screen">
          <ActiveComp />
        </main>
      </div>
    </div>
  );
}