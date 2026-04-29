import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Upload, Copy, Check, ExternalLink, ImagePlus, Trash2 } from 'lucide-react';

const STATIC_MEDIA = [
  { name: 'Temurgen Logo', url: 'https://media.base44.com/images/public/699b3e54916269b7105e3421/919fb0724_TEMURGEN_LOGO_L1.png', static: true },
  { name: 'Hero — Uzay', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80&auto=format&fit=crop', static: true },
  { name: 'Mühendislik', url: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=900&q=80&auto=format&fit=crop', static: true },
  { name: 'Savunma Sektörü', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop', static: true },
  { name: 'Savunma Hero', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=70&auto=format&fit=crop', static: true },
  { name: 'Sağlık Teknolojileri', url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80&auto=format&fit=crop', static: true },
  { name: 'Sağlık Hero', url: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1600&q=70&auto=format&fit=crop', static: true },
  { name: 'Endüstriyel', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop', static: true },
];

function CopyBtn({ url }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      className="p-1.5 text-gray-600 hover:text-white transition-colors"
      title="URL Kopyala"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

export default function MediaManager() {
  const [dbAssets, setDbAssets] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [loadingDb, setLoadingDb] = useState(true);

  const loadDbAssets = async () => {
    setLoadingDb(true);
    const rows = await base44.entities.MediaAsset.list('-created_date', 200);
    setDbAssets(rows);
    setLoadingDb(false);
  };

  useEffect(() => { loadDbAssets(); }, []);

  const handleUpload = async (files) => {
    setUploading(true);
    for (const file of files) {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      const fileType = file.type.startsWith('video/') ? 'video' : 'image';
      await base44.entities.MediaAsset.create({
        name: file.name,
        url: file_url,
        fileType,
        source: 'manual',
      });
    }
    await loadDbAssets();
    setUploading(false);
  };

  const handleDelete = async (asset) => {
    if (!window.confirm(`“${asset.name}” arşivden kaldırılsın mı?`)) return;
    await base44.entities.MediaAsset.delete(asset.id);
    setDbAssets(prev => prev.filter(a => a.id !== asset.id));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    if (files.length) handleUpload(files);
  };

  const allMedia = [...STATIC_MEDIA, ...dbAssets];

  return (
    <div className="p-8 lg:p-12">
      {/* Page Header */}
      <div className="mb-12 pb-8 border-b border-white/5">
        <p className="text-xs text-gray-600 uppercase tracking-widest mb-2">Yönetim</p>
        <h2 className="text-3xl font-black text-white">Medya Arşivi</h2>
        <p className="text-sm text-gray-600 mt-2">{allMedia.length} medya — {dbAssets.filter(a => a.source === 'blog').length} blog'dan otomatik eklendi</p>
      </div>

      {/* Upload Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`mb-12 border border-dashed p-12 text-center transition-all ${
          dragOver ? 'border-white/30 bg-white/[0.03]' : 'border-white/10 hover:border-white/20'
        }`}
      >
        <div className="w-12 h-12 border border-white/10 flex items-center justify-center mx-auto mb-6">
          <ImagePlus className="w-5 h-5 text-gray-600" />
        </div>
        <p className="text-xs text-gray-600 uppercase tracking-widest mb-2">Görsel Yükle</p>
        <p className="text-gray-700 text-sm mb-6">Sürükleyip bırakın veya bilgisayarınızdan seçin</p>
        <label className="cursor-pointer inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-white text-xs font-semibold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
          <Upload className="w-4 h-4" />
          {uploading ? 'Yükleniyor...' : 'Dosya Seç'}
          <input type="file" accept="image/*" multiple className="hidden" onChange={e => handleUpload(Array.from(e.target.files))} />
        </label>
        <p className="text-xs text-gray-800 mt-4">JPG, PNG, WEBP — Çoklu seçim desteklenir</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-white/5">
        {allMedia.map((item, i) => (
          <div key={i} className="bg-black group overflow-hidden">
            {/* Image */}
            <div className="relative h-40 overflow-hidden bg-white/[0.02]">
              <img
                src={item.url}
                alt={item.name}
                className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              {item.static && (
                <span className="absolute top-3 left-3 text-xs text-gray-600 uppercase tracking-widest border border-white/5 bg-black/80 px-2 py-0.5">
                  Statik
                </span>
              )}
              {item.source === 'blog' && (
                <span className="absolute top-3 left-3 text-xs text-gray-600 uppercase tracking-widest border border-white/5 bg-black/80 px-2 py-0.5">
                  Blog
                </span>
              )}
            </div>
            {/* Info */}
            <div className="p-4 border-t border-white/5">
              <p className="text-xs text-gray-500 truncate mb-3">{item.name}</p>
              <div className="flex items-center gap-0.5">
                <CopyBtn url={item.url} />
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-700 hover:text-white transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a href={item.url} download className="p-1.5 text-gray-700 hover:text-white transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </a>
                {!item.static && (
                  <button onClick={() => handleDelete(item)} className="p-1.5 text-gray-700 hover:text-red-400 transition-colors" title="Sil">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}