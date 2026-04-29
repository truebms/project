import React, { useState, useRef } from 'react';
import { LanguageProvider, useLanguage } from '../components/temurgen/LanguageContext';
import Header from '../components/temurgen/Header';
import Footer from '../components/temurgen/Footer';
import { ArrowRight, CheckCircle, Paperclip, X, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

function ContactContent() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', sector: '', type: 'project', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [files, setFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFiles = (newFiles) => {
    const accepted = Array.from(newFiles).filter(f => f.size <= 20 * 1024 * 1024);
    setFiles(prev => [...prev, ...accepted].slice(0, 5));
  };

  const removeFile = (idx) => setFiles(prev => prev.filter((_, i) => i !== idx));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    let fileUrls = [];
    for (const file of files) {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      fileUrls.push(file_url);
    }
    // Save to database
    await base44.entities.ContactMessage.create({
      name: form.name,
      company: form.company,
      email: form.email,
      phone: form.phone,
      sector: form.sector,
      type: form.type,
      message: form.message,
      fileUrls,
      status: 'new',
    });
    const attachmentLinks = fileUrls.length > 0
      ? `\n\nEkler:\n${fileUrls.map((u, i) => `${i + 1}. ${u}`).join('\n')}`
      : '';
    const body = `Ad Soyad: ${form.name}\nKurum: ${form.company}\nE-posta: ${form.email}\nTelefon: ${form.phone}\nSektör: ${form.sector}\nBaşvuru Türü: ${form.type}\n\nMesaj:\n${form.message}${attachmentLinks}`;
    await base44.integrations.Core.SendEmail({
      to: form.email,
      subject: `[Temurgen] Yeni İletişim Formu - ${form.name}`,
      body,
    });
    setSending(false);
    setSent(true);
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <Header currentPage="Contact" />

      {/* Hero */}
      <section className="pt-36 pb-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-6">Temurgen Teknoloji</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white max-w-4xl leading-tight mb-8">
            {t.contact.title}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
            {t.contact.sub}
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
            {/* Info Panel */}
            <div className="lg:col-span-2 border-r border-white/5 pr-16 pb-16 lg:pb-0">
              <div className="mb-12">
                <h2 className="text-xl font-bold text-white mb-4">{t.contact.projectTitle}</h2>
                <p className="text-sm text-gray-500 leading-relaxed">{t.contact.projectSub}</p>
              </div>
              <div className="h-px bg-white/5 mb-12" />
              <div className="mb-12">
                <h2 className="text-xl font-bold text-white mb-4">{t.contact.partnerTitle}</h2>
                <p className="text-sm text-gray-500 leading-relaxed">{t.contact.partnerSub}</p>
              </div>
              <div className="h-px bg-white/5 mb-12" />
              <div>
                <p className="text-xs text-gray-700 uppercase tracking-widest mb-4">Protocol</p>
                <ul className="space-y-3">
                  {['Technical review within 72h', 'Engineering-level response', 'NDA available on request'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-500">
                      <div className="w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 lg:pl-16 pt-8 lg:pt-0">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full py-24 text-center">
                  <CheckCircle className="w-16 h-16 text-white/30 mb-6" strokeWidth={1} />
                  <h3 className="text-2xl font-bold text-white mb-4">{t.contact.sent}</h3>
                  <p className="text-gray-500 text-sm">Temurgen Engineering Team</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Type Selector */}
                  <div>
                    <label className="block text-xs text-gray-600 uppercase tracking-widest mb-3">{t.contact.type}</label>
                    <div className="flex gap-0">
                      {[
                        { val: 'project', label: t.contact.typeProject },
                        { val: 'partner', label: t.contact.typePartner },
                        { val: 'info', label: t.contact.typeInfo },
                      ].map(opt => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setForm({ ...form, type: opt.val })}
                          className={`flex-1 py-3 text-xs uppercase tracking-widest border transition-all ${
                            form.type === opt.val
                              ? 'border-white text-white bg-white/5'
                              : 'border-white/10 text-gray-600 hover:border-white/30 hover:text-gray-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs text-gray-600 uppercase tracking-widest mb-2">{t.contact.name}</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border border-white/10 text-white px-4 py-3 text-sm focus:border-white/40 outline-none transition-colors placeholder-gray-700"
                        placeholder="—"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 uppercase tracking-widest mb-2">{t.contact.company}</label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full bg-transparent border border-white/10 text-white px-4 py-3 text-sm focus:border-white/40 outline-none transition-colors placeholder-gray-700"
                        placeholder="—"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 uppercase tracking-widest mb-2">{t.contact.email}</label>
                      <input
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        type="email"
                        required
                        className="w-full bg-transparent border border-white/10 text-white px-4 py-3 text-sm focus:border-white/40 outline-none transition-colors placeholder-gray-700"
                        placeholder="—"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 uppercase tracking-widest mb-2">{t.contact.phone}</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full bg-transparent border border-white/10 text-white px-4 py-3 text-sm focus:border-white/40 outline-none transition-colors placeholder-gray-700"
                        placeholder="—"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-600 uppercase tracking-widest mb-2">{t.contact.sector}</label>
                    <select
                      name="sector"
                      value={form.sector}
                      onChange={handleChange}
                      className="w-full bg-black border border-white/10 text-gray-400 px-4 py-3 text-sm focus:border-white/40 outline-none transition-colors"
                    >
                      <option value="">—</option>
                      <option value="defense">Defense & Aerospace</option>
                      <option value="health">Health Technologies</option>
                      <option value="industrial">Industrial & Structural</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-600 uppercase tracking-widest mb-2">{t.contact.message}</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full bg-transparent border border-white/10 text-white px-4 py-3 text-sm focus:border-white/40 outline-none transition-colors placeholder-gray-700 resize-none"
                      placeholder="—"
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-xs text-gray-600 uppercase tracking-widest mb-3">{t.contact.attach}</label>
                    <div
                      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
                      onClick={() => fileInputRef.current?.click()}
                      className={`border border-dashed transition-colors cursor-pointer px-6 py-8 flex flex-col items-center gap-3 ${
                        dragOver ? 'border-white/40 bg-white/5' : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      <Paperclip className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                      <p className="text-xs text-gray-600 text-center">{t.contact.attachSub}</p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        className="hidden"
                        onChange={(e) => handleFiles(e.target.files)}
                      />
                    </div>
                    {files.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {files.map((f, i) => (
                          <li key={i} className="flex items-center justify-between gap-3 border border-white/10 px-4 py-2">
                            <span className="text-xs text-gray-400 truncate">{f.name}</span>
                            <button type="button" onClick={() => removeFile(i)} className="text-gray-600 hover:text-white transition-colors flex-shrink-0">
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="group flex items-center gap-4 bg-white text-black px-10 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> {t.contact.send}...</>
                    ) : (
                      <>{t.contact.send}<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function Contact() {
  return (
    <LanguageProvider>
      <ContactContent />
    </LanguageProvider>
  );
}