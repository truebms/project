import React, { useState } from 'react';
import { Download, ExternalLink, Copy, Check } from 'lucide-react';

const ALL_MEDIA = [
  {
    category: 'Logo & Marka',
    items: [
      {
        name: 'Temurgen Logo (Light)',
        url: 'https://media.base44.com/images/public/699b3e54916269b7105e3421/919fb0724_TEMURGEN_LOGO_L1.png',
        type: 'PNG',
      },
    ],
  },
  {
    category: 'Hero & Genel Görseller',
    items: [
      {
        name: 'Hero - Uzaydan Dünya Görüntüsü',
        url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Mühendislik Hassasiyeti',
        url: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=900&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
    ],
  },
  {
    category: 'Sektör Görselleri',
    items: [
      {
        name: 'Savunma & Havacılık',
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Savunma Hero (Büyük)',
        url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=70&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Sağlık Teknolojileri',
        url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Sağlık Hero (Büyük)',
        url: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1600&q=70&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Endüstriyel Sistemler',
        url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
    ],
  },
  {
    category: 'Blog Görselleri',
    items: [
      {
        name: 'Blog - İnsansız Hava Araçları',
        url: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Blog - Savunma Elektronik',
        url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Blog - Medikal İmplant',
        url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Blog - Robotik Cerrahi',
        url: 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Blog - Endüstriyel Robot',
        url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
      {
        name: 'Blog - CNC İşleme',
        url: 'https://images.unsplash.com/photo-1565514158740-064f34bd5717?w=800&q=80&auto=format&fit=crop',
        type: 'JPG',
      },
    ],
  },
];

function CopyButton({ url }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1 px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all"
    >
      {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
      {copied ? 'Kopyalandı' : 'URL Kopyala'}
    </button>
  );
}

export default function MediaAssets() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-12">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Proje Medya Arşivi</p>
          <h1 className="text-4xl font-black text-white mb-4">Tüm Görseller</h1>
          <p className="text-gray-500 text-sm max-w-xl">
            Projedeki tüm medya dosyaları aşağıda listelenmiştir. Görseli tam boyutlu açmak için 
            <strong className="text-gray-300"> "Aç"</strong> butonuna, indirmek için sağ tıklayıp 
            <strong className="text-gray-300"> "Resmi farklı kaydet"</strong> seçeneğini kullanın.
          </p>
        </div>

        <div className="space-y-16">
          {ALL_MEDIA.map((group) => (
            <div key={group.category}>
              <h2 className="text-xs text-gray-600 uppercase tracking-widest mb-6 pb-3 border-b border-white/5">
                {group.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.items.map((item) => (
                  <div key={item.name} className="border border-white/10 bg-white/[0.02] overflow-hidden">
                    {/* Preview */}
                    <div className="relative h-44 overflow-hidden bg-white/5">
                      <img
                        src={item.url}
                        alt={item.name}
                        className="w-full h-full object-cover opacity-80"
                        loading="lazy"
                      />
                      <div className="absolute top-2 right-2">
                        <span className="text-xs bg-black/70 text-gray-400 px-2 py-0.5 border border-white/10">
                          {item.type}
                        </span>
                      </div>
                    </div>
                    {/* Info */}
                    <div className="p-4">
                      <p className="text-sm font-medium text-white mb-3">{item.name}</p>
                      <div className="flex gap-2 flex-wrap">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-1.5 text-xs bg-white text-black hover:bg-gray-100 transition-colors font-medium"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Aç
                        </a>
                        <a
                          href={item.url}
                          download
                          className="flex items-center gap-1 px-3 py-1.5 text-xs border border-white/20 text-gray-400 hover:text-white hover:border-white/40 transition-all"
                        >
                          <Download className="w-3 h-3" />
                          İndir
                        </a>
                        <CopyButton url={item.url} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-6 border border-white/10 bg-white/[0.02]">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Not</p>
          <p className="text-sm text-gray-500 leading-relaxed">
            Unsplash görselleri ücretsiz ticari kullanım lisansına sahiptir (Unsplash License). 
            Temurgen logosu ise şirkete ait telif hakkı korumalı bir varlıktır.
            İndirme işlemi için görseli yeni sekmede açıp <strong className="text-gray-300">sağ tık → Resmi farklı kaydet</strong> yapabilirsiniz.
          </p>
        </div>
      </div>
    </div>
  );
}