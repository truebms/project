import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Pencil, Trash2, Eye, EyeOff, Calendar, Search, X, Save, Upload, FileText, ArrowLeft } from 'lucide-react';
import { POSTS as STATIC_POSTS } from '../BlogPosts';

const EMPTY_POST = {
  titleTr: '', titleEn: '',
  contentTr: '', contentEn: '',
  tag: 'Savunma', category: 'defense',
  image: '', date: new Date().toISOString().split('T')[0],
  type: 'article', published: true,
  seoTitleTr: '', seoTitleEn: '',
  seoDescTr: '', seoDescEn: '',
  seoKeywords: '', slug: '', canonicalUrl: '',
};

const TAGS = ['Savunma', 'Sağlık', 'Endüstri', 'Teknoloji', 'Haber'];
const CATEGORIES = [
  { value: 'defense', label: 'Savunma Sanayi' },
  { value: 'health', label: 'Sağlık Teknolojileri' },
  { value: 'industrial', label: 'Endüstriyel & Yapısal' },
  { value: 'all', label: 'Genel' },
];

function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs text-gray-600 uppercase tracking-widest block mb-2">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full bg-black border border-white/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-700";
const selectCls = "w-full bg-black border border-white/10 text-white px-3 py-3 text-sm focus:outline-none focus:border-white/30";

export default function BlogManager() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_POST);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.BlogPost.list('-date', 100);
    // Merge static posts (mark them, no edit/delete)
    const staticMapped = STATIC_POSTS.map(p => ({
      ...p,
      id: `static_${p.id}`,
      titleTr: p.titleTr,
      titleEn: p.titleEn,
      _static: true,
    }));
    const dbIds = new Set(data.map(d => d.id));
    const mergedStatic = staticMapped.filter(s => !data.some(d => d.titleTr === s.titleTr));
    setPosts([...data, ...mergedStatic]);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(EMPTY_POST); setEditing('new'); };
  const openEdit = (post) => {
    if (post._static) {
      const { _static, id, excerptTr, excerptEn, tag, ...rest } = post;
      // tag'i geçerli enum değerine eşle
      const validTags = ['Savunma', 'Sağlık', 'Endüstri', 'Teknoloji', 'Haber'];
      const mappedTag = validTags.find(t =>
        (tag || '').toLowerCase().includes(t.toLowerCase()) ||
        (post.category === 'defense' && t === 'Savunma') ||
        (post.category === 'health' && t === 'Sağlık') ||
        (post.category === 'industrial' && t === 'Endüstri')
      ) || 'Haber';
      setForm({
        ...EMPTY_POST,
        ...rest,
        tag: mappedTag,
        contentTr: post.contentTr || excerptTr || '',
        contentEn: post.contentEn || excerptEn || '',
      });
      setEditing('new');
    } else {
      setForm({ ...post });
      setEditing(post);
    }
  };
  const closeEditor = () => { setEditing(null); setForm(EMPTY_POST); };

  const save = async () => {
    setSaving(true);
    if (editing === 'new') {
      await base44.entities.BlogPost.create(form);
    } else {
      await base44.entities.BlogPost.update(editing.id, form);
    }
    setSaving(false);
    closeEditor();
    load();
  };

  const remove = async (post) => {
    if (!window.confirm(`"${post.titleTr}" silinsin mi?`)) return;
    await base44.entities.BlogPost.delete(post.id);
    load();
  };

  const togglePublish = async (post) => {
    await base44.entities.BlogPost.update(post.id, { published: !post.published });
    load();
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setForm(f => ({ ...f, image: file_url }));
    // Medya arşivine kaydet
    await base44.entities.MediaAsset.create({
      name: file.name,
      url: file_url,
      fileType: 'image',
      source: 'blog',
      relatedTitle: form.titleTr || 'Yeni Yazı',
    });
    setUploading(false);
  };

  const handleVideoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setForm(f => ({ ...f, videoUrl: file_url }));
    // Medya arşivine kaydet
    await base44.entities.MediaAsset.create({
      name: file.name,
      url: file_url,
      fileType: 'video',
      source: 'blog',
      relatedTitle: form.titleTr || 'Yeni Yazı',
    });
    setUploading(false);
  };

  const filtered = posts.filter(p =>
    p.titleTr?.toLowerCase().includes(search.toLowerCase()) ||
    p.titleEn?.toLowerCase().includes(search.toLowerCase())
  );

  /* ──────── EDITOR ──────── */
  if (editing !== null) {
    return (
      <div className="p-8 lg:p-12 max-w-5xl">
        {/* Editor Header */}
        <div className="mb-12 pb-8 border-b border-white/5">
          <button
            onClick={closeEditor}
            className="flex items-center gap-2 text-xs text-gray-600 uppercase tracking-widest hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Geri Dön
          </button>
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-2">
            {editing === 'new' ? 'Yeni İçerik' : 'Düzenle'}
          </p>
          <h2 className="text-3xl font-black text-white">
            {editing === 'new' ? 'Blog Yazısı Ekle' : (form.titleTr || 'Başlıksız')}
          </h2>
        </div>

        <div className="space-y-8">
          {/* Titles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Başlık (Türkçe) *">
              <input value={form.titleTr} onChange={e => setForm(f => ({ ...f, titleTr: e.target.value }))} className={inputCls} placeholder="Türkçe başlık..." />
            </Field>
            <Field label="Title (English) *">
              <input value={form.titleEn} onChange={e => setForm(f => ({ ...f, titleEn: e.target.value }))} className={inputCls} placeholder="English title..." />
            </Field>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="İçerik (Türkçe)">
              <textarea value={form.contentTr} onChange={e => setForm(f => ({ ...f, contentTr: e.target.value }))} rows={30} className={inputCls + " resize-y"} placeholder="Türkçe içerik..." />
            </Field>
            <Field label="Content (English)">
              <textarea value={form.contentEn} onChange={e => setForm(f => ({ ...f, contentEn: e.target.value }))} rows={30} className={inputCls + " resize-y"} placeholder="English content..." />
            </Field>
          </div>

          {/* Meta row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Field label="Etiket">
              <select value={form.tag} onChange={e => setForm(f => ({ ...f, tag: e.target.value }))} className={selectCls}>
                {TAGS.map(t => <option key={t} value={t} className="bg-black">{t}</option>)}
              </select>
            </Field>
            <Field label="Kategori">
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className={selectCls}>
                {CATEGORIES.map(c => <option key={c.value} value={c.value} className="bg-black">{c.label}</option>)}
              </select>
            </Field>
            <Field label="Tip">
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className={selectCls}>
                <option value="article" className="bg-black">Makale</option>
                <option value="video" className="bg-black">Video</option>
              </select>
            </Field>
            <Field label="Tarih">
              <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className={selectCls} />
            </Field>
          </div>

          {/* Image */}
          <Field label="Görsel">
            <div className="flex gap-3 items-stretch">
              <input
                value={form.image}
                onChange={e => setForm(f => ({ ...f, image: e.target.value }))}
                className={inputCls}
                placeholder="https://... URL girin ya da dosya yükleyin"
              />
              <label className="cursor-pointer flex-shrink-0 flex items-center gap-2 px-5 border border-white/10 text-gray-500 hover:text-white hover:border-white/30 transition-all text-xs uppercase tracking-widest whitespace-nowrap">
                <Upload className="w-3.5 h-3.5" />
                {uploading ? 'Yükleniyor...' : 'Yükle'}
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </div>
            {form.image && (
              <div className="mt-4 relative h-40 w-64 overflow-hidden border border-white/10">
                <img src={form.image} alt="" className="w-full h-full object-cover opacity-80" />
              </div>
            )}
          </Field>

          {/* Video */}
          {form.type === 'video' && (
            <Field label="Video">
              <div className="flex gap-3 items-stretch">
                <input
                  value={form.videoUrl || ''}
                  onChange={e => setForm(f => ({ ...f, videoUrl: e.target.value }))}
                  className={inputCls}
                  placeholder="Video URL veya YouTube embed linki"
                />
                <label className="cursor-pointer flex-shrink-0 flex items-center gap-2 px-5 border border-white/10 text-gray-500 hover:text-white hover:border-white/30 transition-all text-xs uppercase tracking-widest whitespace-nowrap">
                  <Upload className="w-3.5 h-3.5" />
                  {uploading ? 'Yükleniyor...' : 'Video Yükle'}
                  <input type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} />
                </label>
              </div>
            </Field>
          )}

          {/* SEO Section */}
          <div className="border border-white/5 p-6 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs text-gray-600 uppercase tracking-widest">SEO & Meta</span>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="SEO Başlık (TR)">
                <input value={form.seoTitleTr} onChange={e => setForm(f => ({ ...f, seoTitleTr: e.target.value }))} className={inputCls} placeholder="Sayfa başlığı (50-60 karakter ideal)" />
                <p className="text-xs text-gray-700 mt-1">{(form.seoTitleTr || '').length}/60</p>
              </Field>
              <Field label="SEO Title (EN)">
                <input value={form.seoTitleEn} onChange={e => setForm(f => ({ ...f, seoTitleEn: e.target.value }))} className={inputCls} placeholder="Page title (50-60 chars ideal)" />
                <p className="text-xs text-gray-700 mt-1">{(form.seoTitleEn || '').length}/60</p>
              </Field>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Meta Açıklama (TR)">
                <textarea value={form.seoDescTr} onChange={e => setForm(f => ({ ...f, seoDescTr: e.target.value }))} rows={3} className={inputCls + ' resize-none'} placeholder="Sayfa açıklaması (150-160 karakter ideal)" />
                <p className={`text-xs mt-1 ${(form.seoDescTr||'').length > 160 ? 'text-red-500' : 'text-gray-700'}`}>{(form.seoDescTr || '').length}/160</p>
              </Field>
              <Field label="Meta Description (EN)">
                <textarea value={form.seoDescEn} onChange={e => setForm(f => ({ ...f, seoDescEn: e.target.value }))} rows={3} className={inputCls + ' resize-none'} placeholder="Page description (150-160 chars ideal)" />
                <p className={`text-xs mt-1 ${(form.seoDescEn||'').length > 160 ? 'text-red-500' : 'text-gray-700'}`}>{(form.seoDescEn || '').length}/160</p>
              </Field>
            </div>

            <Field label="Anahtar Kelimeler">
              <input value={form.seoKeywords} onChange={e => setForm(f => ({ ...f, seoKeywords: e.target.value }))} className={inputCls} placeholder="mühendislik, savunma sanayi, CNC imalat (virgülle ayırın)" />
            </Field>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="URL Slug">
                <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') }))} className={inputCls} placeholder="ornek-yazi-basligi" />
              </Field>
              <Field label="Canonical URL">
                <input value={form.canonicalUrl} onChange={e => setForm(f => ({ ...f, canonicalUrl: e.target.value }))} className={inputCls} placeholder="https://temurgen.com/blog/..." />
              </Field>
            </div>
          </div>

          {/* Published toggle */}
          <div className="flex gap-4">
            <button
              onClick={save}
              disabled={saving || !form.titleTr || !form.titleEn}
              className="flex items-center gap-3 px-8 py-4 bg-white text-black text-xs font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors disabled:opacity-30"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Kaydediliyor...' : 'Kaydet'}
            </button>
            <button onClick={closeEditor} className="px-8 py-4 border border-white/10 text-gray-500 hover:text-white hover:border-white/30 text-xs uppercase tracking-widest transition-colors">
              İptal
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ──────── LIST ──────── */
  return (
    <div className="p-8 lg:p-12">
      {/* Page Header */}
      <div className="flex items-end justify-between mb-12 pb-8 border-b border-white/5">
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-2">Yönetim</p>
          <h2 className="text-3xl font-black text-white">Blog & Haberler</h2>
          <p className="text-sm text-gray-600 mt-2">{posts.length} yazı</p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-3 px-6 py-3.5 bg-white text-black text-xs font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Yeni Yazı
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-8 max-w-sm">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Başlıkta ara..."
          className="w-full bg-black border border-white/10 text-white pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-white/20 placeholder:text-gray-700"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-32">
          <div className="w-5 h-5 border-2 border-white/10 border-t-white rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-32 text-center border border-white/5">
          <FileText className="w-10 h-10 text-white/5 mx-auto mb-4" />
          <p className="text-gray-700 text-xs uppercase tracking-widest">
            {posts.length === 0 ? 'Henüz yazı yok. İlk yazıyı ekleyin.' : 'Sonuç bulunamadı.'}
          </p>
        </div>
      ) : (
        <div className="border border-white/5 divide-y divide-white/5">
          {filtered.map(post => (
            <div key={post.id} className="flex items-center gap-5 p-5 hover:bg-white/[0.02] transition-all group">
              {/* Thumbnail */}
              <div className="w-12 h-12 flex-shrink-0 overflow-hidden bg-white/5 border border-white/5">
                {post.image ? (
                  <img src={post.image} alt="" className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FileText className="w-4 h-4 text-gray-700" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <span className={`text-xs px-2 py-0.5 border tracking-widest uppercase ${post.published ? 'border-white/15 text-gray-400' : 'border-white/5 text-gray-700'}`}>
                    {post.published ? 'Yayında' : 'Taslak'}
                  </span>
                  <span className="text-xs text-gray-700 uppercase tracking-widest">{post.tag}</span>
                  <span className="text-xs text-gray-800 uppercase tracking-widest">{post.type === 'video' ? '● Video' : ''}</span>
                </div>
                <p className="text-sm font-semibold text-white truncate">{post.titleTr}</p>
                <p className="text-xs text-gray-600 truncate">{post.titleEn}</p>
              </div>

              {/* Date */}
              <div className="hidden lg:flex items-center gap-1.5 text-xs text-gray-700 flex-shrink-0">
                <Calendar className="w-3 h-3" />
                {post.date}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-0.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                {post._static ? (
                  <button onClick={() => openEdit(post)} className="p-2 text-gray-600 hover:text-white transition-colors" title="DB'ye kopyala ve düzenle">
                    <Pencil className="w-4 h-4" />
                  </button>
                ) : (
                  <>
                    <button onClick={() => togglePublish(post)} title={post.published ? 'Gizle' : 'Yayınla'} className="p-2 text-gray-600 hover:text-white transition-colors">
                      {post.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button onClick={() => openEdit(post)} className="p-2 text-gray-600 hover:text-white transition-colors">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => remove(post)} className="p-2 text-gray-600 hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}