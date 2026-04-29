import React, { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { Save, RefreshCw, Eye, EyeOff, Copy, Check, ExternalLink, FileCode, ChevronRight, Code2, AlertTriangle } from 'lucide-react';

const SETTING_GROUPS = [
  {
    id: 'contact',
    label: 'İletişim Bilgileri',
    fields: [
      { key: 'contact_email', label: 'E-posta', placeholder: 'info@temurgen.com', type: 'text' },
      { key: 'contact_phone', label: 'Telefon', placeholder: '+90 312 000 00 00', type: 'text' },
      { key: 'contact_address', label: 'Adres', placeholder: 'Ankara, Türkiye', type: 'text' },
      { key: 'contact_linkedin', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/company/...', type: 'text' },
    ],
  },
  {
    id: 'hero',
    label: 'Ana Sayfa Hero',
    fields: [
      { key: 'hero_tag', label: 'Üst Etiket', placeholder: 'Temurgen Teknoloji — Engineering Authority', type: 'text' },
      { key: 'hero_title_tr', label: 'Başlık Satır 1 (TR)', placeholder: '', type: 'text' },
      { key: 'hero_title_en', label: 'Başlık Satır 1 (EN)', placeholder: '', type: 'text' },
      { key: 'hero_sub_tr', label: 'Alt Başlık (TR)', placeholder: '', type: 'textarea' },
      { key: 'hero_sub_en', label: 'Alt Başlık (EN)', placeholder: '', type: 'textarea' },
    ],
  },
  {
    id: 'company',
    label: 'Şirket Bilgileri',
    fields: [
      { key: 'company_name', label: 'Şirket Adı', placeholder: 'Temurgen Teknoloji', type: 'text' },
      { key: 'company_tagline_tr', label: 'Slogan (TR)', placeholder: '', type: 'text' },
      { key: 'company_tagline_en', label: 'Slogan (EN)', placeholder: '', type: 'text' },
      { key: 'company_founded', label: 'Kuruluş Yılı', placeholder: '2020', type: 'text' },
    ],
  },
  {
    id: 'seo',
    label: 'SEO & Meta',
    fields: [
      { key: 'seo_title', label: 'Sayfa Başlığı', placeholder: 'Temurgen Teknoloji', type: 'text' },
      { key: 'seo_description_tr', label: 'Meta Açıklama (TR)', placeholder: '', type: 'textarea' },
      { key: 'seo_description_en', label: 'Meta Açıklama (EN)', placeholder: '', type: 'textarea' },
      { key: 'seo_keywords', label: 'Anahtar Kelimeler', placeholder: 'mühendislik, savunma, sağlık', type: 'text' },
    ],
  },
];

const FILES = [
  { path: 'pages/Home.jsx', desc: 'Ana sayfa — Hero, sektörler, son haberler' },
  { path: 'pages/About.jsx', desc: 'Hakkımızda sayfası' },
  { path: 'pages/Blog.jsx', desc: 'Blog & Haberler' },
  { path: 'pages/Contact.jsx', desc: 'İletişim formu' },
  { path: 'pages/BusinessModel.jsx', desc: 'İş Modeli' },
  { path: 'pages/SectorDefense.jsx', desc: 'Savunma Sektörü' },
  { path: 'pages/SectorHealth.jsx', desc: 'Sağlık Teknolojileri' },
  { path: 'pages/SectorIndustrial.jsx', desc: 'Endüstriyel Sistemler' },
  { path: 'components/temurgen/Header.jsx', desc: 'Site başlığı ve navigasyon' },
  { path: 'components/temurgen/Footer.jsx', desc: 'Site altbilgisi' },
  { path: 'components/temurgen/translations.jsx', desc: 'Tüm çeviri metinleri' },
  { path: 'App.jsx', desc: 'React Router — tüm rotalar' },
  { path: 'index.html', desc: 'SEO meta ve JSON-LD' },
  { path: 'index.css', desc: 'CSS değişkenleri ve Tailwind base' },
];

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      className="p-1 text-gray-700 hover:text-white transition-colors">
      {copied ? <Check className="w-3 h-3 text-white" /> : <Copy className="w-3 h-3" />}
    </button>
  );
}

// ── Code Editor Section ──────────────────────────────────────────────
function CodeEditor() {
  const [selectedFile, setSelectedFile] = useState(FILES[0]);
  const [code, setCode] = useState('');
  const [originalCode, setOriginalCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [applied, setApplied] = useState(false);
  const textareaRef = useRef(null);

  // Load saved code from DB (SiteSettings with key = "code::<path>")
  const loadCode = async (file) => {
    setLoading(true);
    try {
      const rows = await base44.entities.SiteSettings.filter({ key: `code::${file.path}` });
      if (rows.length > 0) {
        setCode(rows[0].value);
        setOriginalCode(rows[0].value);
      } else {
        const placeholder = `// ${file.path}\n// ${file.desc}\n//\n// Bu dosyanın kodunu buraya yapıştırın ve düzenleyin.\n// "Uygula" butonuna tıkladığınızda değişiklikleriniz\n// Base44 Code editörüne aktarılmaya hazır hale gelir.\n`;
        setCode(placeholder);
        setOriginalCode(placeholder);
      }
    } catch {
      setCode('');
      setOriginalCode('');
    }
    setLoading(false);
  };

  useEffect(() => { loadCode(selectedFile); }, [selectedFile]);

  const handleApply = async () => {
    // Save to DB
    try {
      const rows = await base44.entities.SiteSettings.filter({ key: `code::${selectedFile.path}` });
      if (rows.length > 0) {
        await base44.entities.SiteSettings.update(rows[0].id, { value: code });
      } else {
        await base44.entities.SiteSettings.create({
          key: `code::${selectedFile.path}`,
          value: code,
          label: selectedFile.path,
          group: 'code',
        });
      }
    } catch {}
    // Copy to clipboard
    navigator.clipboard.writeText(code);
    setOriginalCode(code);
    setApplied(true);
    setTimeout(() => setApplied(false), 3000);
  };

  const handleTabKey = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = textareaRef.current;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const newVal = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newVal);
      setTimeout(() => { el.selectionStart = el.selectionEnd = start + 2; }, 0);
    }
  };

  const isDirty = code !== originalCode;
  const lineCount = code.split('\n').length;

  return (
    <div className="border-t border-white/10 mt-0">
      {/* Code Editor Header */}
      <div className="px-6 py-5 border-b border-white/5 bg-white/[0.01]">
        <div className="flex items-center gap-3 mb-1">
          <Code2 className="w-4 h-4 text-gray-600" />
          <p className="text-xs text-gray-600 uppercase tracking-widest">Kod Editörü</p>
        </div>
        <p className="text-sm font-bold text-white">Dosya İçeriğini Düzenle</p>
      </div>

      {/* File selector */}
      <div className="px-6 py-4 border-b border-white/5">
        <p className="text-xs text-gray-700 uppercase tracking-widest mb-3">Dosya Seç</p>
        <div className="grid grid-cols-1 gap-1 max-h-48 overflow-y-auto pr-1">
          {FILES.map(f => (
            <button
              key={f.path}
              onClick={() => setSelectedFile(f)}
              className={`w-full text-left px-4 py-2.5 flex items-center gap-3 border-l-2 text-xs transition-all ${
                selectedFile.path === f.path
                  ? 'border-white text-white bg-white/[0.04]'
                  : 'border-transparent text-gray-600 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              <FileCode className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="font-mono truncate">{f.path}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="px-6 py-5">
        {/* Editor toolbar */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-gray-600">{selectedFile.path}</span>
            {isDirty && <span className="w-1.5 h-1.5 rounded-full bg-white/50 inline-block" title="Kaydedilmemiş değişiklik" />}
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-700">
            <span>{lineCount} satır</span>
            <CopyBtn text={code} />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64 border border-white/5 bg-black">
            <div className="w-4 h-4 border-2 border-white/10 border-t-white rounded-full animate-spin" />
          </div>
        ) : (
          <div className="relative">
            {/* Line numbers */}
            <div className="flex border border-white/10 overflow-hidden">
              <div className="flex-shrink-0 bg-white/[0.02] border-r border-white/5 py-4 px-3 select-none">
                {Array.from({ length: lineCount }, (_, i) => (
                  <div key={i} className="text-xs text-gray-800 font-mono leading-[1.6rem] text-right min-w-[2rem]">
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                ref={textareaRef}
                value={code}
                onChange={e => setCode(e.target.value)}
                onKeyDown={handleTabKey}
                spellCheck={false}
                className="flex-1 bg-black text-gray-300 font-mono text-xs px-4 py-4 focus:outline-none resize-none leading-[1.6rem] min-h-[400px]"
                style={{ tabSize: 2 }}
              />
            </div>
          </div>
        )}

        {/* Apply info box */}
        {applied && (
          <div className="mt-4 flex items-start gap-3 p-4 border border-white/20 bg-white/[0.03]">
            <Check className="w-4 h-4 text-white flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-white font-semibold mb-1">Kod panoya kopyalandı ve veritabanına kaydedildi.</p>
              <p className="text-xs text-gray-500 leading-relaxed">
                Değişikliği uygulamak için: <strong className="text-gray-300">Base44 Dashboard → Code → {selectedFile.path}</strong> dosyasını açıp yapıştırın.
              </p>
              <a
                href="https://app.base44.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-2 text-xs text-gray-400 hover:text-white transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                Base44 Dashboard'u Aç
              </a>
            </div>
          </div>
        )}

        {!applied && (
          <div className="mt-3 flex items-center gap-2 text-xs text-gray-700">
            <AlertTriangle className="w-3 h-3 flex-shrink-0" />
            <span>Uygula butonu kodu panoya kopyalar ve DB'ye kaydeder. Dosyaya yapıştırmak için Base44 Code editörünü kullanın.</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 mt-5">
          <button
            onClick={handleApply}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-white text-black text-xs font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors disabled:opacity-40"
          >
            {applied ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            {applied ? 'Uygulandı' : 'Uygula'}
          </button>
          {isDirty && (
            <button
              onClick={() => setCode(originalCode)}
              className="px-6 py-3 border border-white/10 text-gray-600 hover:text-white text-xs uppercase tracking-widest transition-colors"
            >
              Sıfırla
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────
export default function CodeGuide() {
  const [section, setSection] = useState('settings');
  const [activeGroup, setActiveGroup] = useState('contact');
  const [settings, setSettings] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [previewPage, setPreviewPage] = useState('/');
  const iframeRef = useRef(null);

  useEffect(() => {
    base44.entities.SiteSettings.list().then(rows => {
      const map = {};
      rows.filter(r => !r.key?.startsWith('code::')).forEach(r => {
        map[r.key] = { id: r.id, value: r.value };
      });
      setSettings(map);
    });
  }, []);

  const getValue = (key) => settings[key]?.value || '';
  const setValue = (key, val) => setSettings(s => ({ ...s, [key]: { ...s[key], value: val } }));

  const saveAll = async () => {
    setSaving(true);
    const group = SETTING_GROUPS.find(g => g.id === activeGroup);
    for (const field of group.fields) {
      const existing = settings[field.key];
      const val = getValue(field.key);
      if (!val) continue;
      if (existing?.id) {
        await base44.entities.SiteSettings.update(existing.id, { value: val });
      } else {
        const created = await base44.entities.SiteSettings.create({
          key: field.key, value: val, label: field.label, group: activeGroup,
        });
        setSettings(s => ({ ...s, [field.key]: { id: created.id, value: val } }));
      }
    }
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const refreshPreview = () => {
    if (iframeRef.current) iframeRef.current.src = iframeRef.current.src;
  };

  const PAGES = ['/', '/About', '/Blog', '/Contact', '/BusinessModel', '/SectorDefense', '/SectorHealth', '/SectorIndustrial'];

  return (
    <div className="flex h-full min-h-screen">
      {/* Left Panel */}
      <div className={`flex flex-col border-r border-white/5 overflow-y-auto transition-all ${showPreview ? 'w-[460px] flex-shrink-0' : 'flex-1'}`}>
        {/* Header */}
        <div className="p-8 border-b border-white/5">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-2">Geliştirici</p>
          <h2 className="text-2xl font-black text-white">Site Editörü</h2>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-white/5">
          {[{ id: 'settings', label: 'Ayarlar' }, { id: 'files', label: 'Dosyalar' }].map(s => (
            <button key={s.id} onClick={() => setSection(s.id)}
              className={`flex-1 py-3.5 text-xs uppercase tracking-widest border-b-2 transition-all ${
                section === s.id ? 'border-white text-white' : 'border-transparent text-gray-600 hover:text-gray-300'}`}>
              {s.label}
            </button>
          ))}
        </div>

        {section === 'settings' && (
          <div className="flex-1 flex flex-col">
            <div className="border-b border-white/5">
              {SETTING_GROUPS.map(g => (
                <button key={g.id} onClick={() => setActiveGroup(g.id)}
                  className={`w-full flex items-center justify-between px-6 py-3 text-xs text-left transition-all border-l-2 ${
                    activeGroup === g.id ? 'border-white text-white bg-white/[0.03]' : 'border-transparent text-gray-600 hover:text-white'}`}>
                  {g.label}
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${activeGroup === g.id ? 'rotate-90 text-white' : 'text-gray-700'}`} />
                </button>
              ))}
            </div>
            <div className="flex-1 p-6 space-y-5">
              {SETTING_GROUPS.find(g => g.id === activeGroup)?.fields.map(field => (
                <div key={field.key}>
                  <label className="text-xs text-gray-600 uppercase tracking-widest block mb-2">{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea value={getValue(field.key)} onChange={e => setValue(field.key, e.target.value)} rows={3} placeholder={field.placeholder}
                      className="w-full bg-black border border-white/10 text-white px-4 py-3 text-xs focus:outline-none focus:border-white/30 resize-none placeholder:text-gray-700" />
                  ) : (
                    <input value={getValue(field.key)} onChange={e => setValue(field.key, e.target.value)} placeholder={field.placeholder}
                      className="w-full bg-black border border-white/10 text-white px-4 py-3 text-xs focus:outline-none focus:border-white/30 placeholder:text-gray-700" />
                  )}
                </div>
              ))}
            </div>
            <div className="p-6 border-t border-white/5">
              <button onClick={saveAll} disabled={saving}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-white text-black text-xs font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors disabled:opacity-40">
                <Save className="w-3.5 h-3.5" />
                {saving ? 'Kaydediliyor...' : saved ? '✓ Kaydedildi' : 'Kaydet'}
              </button>
            </div>
          </div>
        )}

        {section === 'files' && (
          <div className="flex-1 flex flex-col">
            <div className="divide-y divide-white/[0.03]">
              {FILES.map(f => (
                <div key={f.path} className="flex items-start gap-4 px-6 py-4 hover:bg-white/[0.02] transition-all">
                  <FileCode className="w-4 h-4 text-gray-700 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <code className="text-xs text-gray-300 font-mono truncate">{f.path}</code>
                      <CopyBtn text={f.path} />
                    </div>
                    <p className="text-xs text-gray-700 mt-0.5">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Code Editor at the bottom of files section */}
            <CodeEditor />
          </div>
        )}
      </div>

      {/* Right Panel — Preview */}
      {showPreview && (
        <div className="flex-1 flex flex-col bg-black">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 flex-shrink-0">
            <span className="text-xs text-gray-700 uppercase tracking-widest">Önizleme</span>
            <div className="flex-1 flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1.5 max-w-sm">
              <span className="text-xs text-gray-600 flex-shrink-0">{typeof window !== 'undefined' ? window.location.origin : ''}</span>
              <select value={previewPage} onChange={e => setPreviewPage(e.target.value)}
                className="bg-transparent text-xs text-gray-300 focus:outline-none flex-1 min-w-0">
                {PAGES.map(p => <option key={p} value={p} className="bg-black">{p}</option>)}
              </select>
            </div>
            <button onClick={refreshPreview} className="p-1.5 text-gray-600 hover:text-white transition-colors" title="Yenile">
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
            <a href={previewPage} target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-600 hover:text-white transition-colors">
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button onClick={() => setShowPreview(false)} className="p-1.5 text-gray-600 hover:text-white transition-colors">
              <EyeOff className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex-1 relative">
            <iframe ref={iframeRef} src={previewPage} className="w-full h-full border-0" title="Önizleme" />
          </div>
        </div>
      )}

      {!showPreview && (
        <button onClick={() => setShowPreview(true)}
          className="fixed bottom-8 right-8 flex items-center gap-2 px-5 py-3 bg-white text-black text-xs font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors shadow-xl">
          <Eye className="w-3.5 h-3.5" />
          Önizleme
        </button>
      )}
    </div>
  );
}