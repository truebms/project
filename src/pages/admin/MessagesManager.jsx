import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Mail, Paperclip, ChevronDown, ChevronUp, Archive, MailOpen, MessageSquare, RefreshCw, ExternalLink } from 'lucide-react';

const STATUS_LABELS = {
  new: { label: 'Yeni', cls: 'border-white/30 text-white' },
  read: { label: 'Okundu', cls: 'border-white/10 text-gray-500' },
  replied: { label: 'Yanıtlandı', cls: 'border-white/10 text-gray-500' },
  archived: { label: 'Arşivlendi', cls: 'border-white/5 text-gray-700' },
};

const TYPE_LABELS = { project: 'Proje', partner: 'Ortaklık', info: 'Bilgi' };
const SECTOR_LABELS = { defense: 'Savunma', health: 'Sağlık', industrial: 'Endüstri', other: 'Diğer' };

const FILTERS = [
  { key: 'all', label: 'Tümü' },
  { key: 'new', label: 'Yeni' },
  { key: 'read', label: 'Okundu' },
  { key: 'replied', label: 'Yanıtlandı' },
  { key: 'archived', label: 'Arşivlendi' },
];

function MessageRow({ msg, onStatusChange }) {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState(msg.notes || '');
  const [savingNotes, setSavingNotes] = useState(false);
  const s = STATUS_LABELS[msg.status] || STATUS_LABELS.new;

  const markRead = async () => {
    if (msg.status === 'new') {
      await base44.entities.ContactMessage.update(msg.id, { status: 'read' });
      onStatusChange();
    }
  };

  const setStatus = async (status) => {
    await base44.entities.ContactMessage.update(msg.id, { status });
    onStatusChange();
  };

  const saveNotes = async () => {
    setSavingNotes(true);
    await base44.entities.ContactMessage.update(msg.id, { notes });
    setSavingNotes(false);
  };

  const handleOpen = () => {
    setOpen(o => !o);
    markRead();
  };

  const dateStr = msg.created_date
    ? new Date(msg.created_date).toLocaleDateString('tr-TR', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    : '—';

  return (
    <div className={`border-b border-white/5 transition-all ${msg.status === 'new' ? 'bg-white/[0.02]' : ''}`}>
      {/* Row header */}
      <div
        className="flex items-center gap-4 px-6 py-4 cursor-pointer hover:bg-white/[0.02] transition-all"
        onClick={handleOpen}
      >
        <div className="flex-shrink-0">
          {msg.status === 'new'
            ? <Mail className="w-4 h-4 text-white" />
            : <MailOpen className="w-4 h-4 text-gray-700" />}
        </div>

        <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-4">
          <div>
            <p className={`text-sm font-semibold truncate ${msg.status === 'new' ? 'text-white' : 'text-gray-400'}`}>{msg.name}</p>
            <p className="text-xs text-gray-700 truncate">{msg.email}</p>
          </div>
          <div className="hidden md:block">
            <p className="text-xs text-gray-500 truncate">{msg.company || '—'}</p>
            <p className="text-xs text-gray-700">{SECTOR_LABELS[msg.sector] || msg.sector || '—'} · {TYPE_LABELS[msg.type] || msg.type}</p>
          </div>
          <p className="hidden md:block text-xs text-gray-600 truncate pt-0.5">{msg.message?.slice(0, 80)}...</p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          {(msg.fileUrls?.length > 0) && (
            <Paperclip className="w-3.5 h-3.5 text-gray-700" />
          )}
          <span className="hidden sm:block text-xs text-gray-700">{dateStr}</span>
          <span className={`text-xs border px-2 py-0.5 uppercase tracking-widest ${s.cls}`}>{s.label}</span>
          {open ? <ChevronUp className="w-4 h-4 text-gray-700" /> : <ChevronDown className="w-4 h-4 text-gray-700" />}
        </div>
      </div>

      {/* Expanded */}
      {open && (
        <div className="px-6 pb-6 pt-2 border-t border-white/5 bg-black">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Message */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Ad Soyad', val: msg.name },
                  { label: 'E-posta', val: msg.email },
                  { label: 'Telefon', val: msg.phone || '—' },
                  { label: 'Kurum', val: msg.company || '—' },
                  { label: 'Sektör', val: SECTOR_LABELS[msg.sector] || msg.sector || '—' },
                  { label: 'Başvuru Türü', val: TYPE_LABELS[msg.type] || msg.type },
                  { label: 'Tarih', val: dateStr },
                ].map(f => (
                  <div key={f.label}>
                    <p className="text-xs text-gray-700 uppercase tracking-widest mb-1">{f.label}</p>
                    <p className="text-sm text-gray-300">{f.val}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs text-gray-700 uppercase tracking-widest mb-3">Mesaj</p>
                <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap border border-white/5 p-4 bg-white/[0.01]">{msg.message}</p>
              </div>

              {msg.fileUrls?.length > 0 && (
                <div>
                  <p className="text-xs text-gray-700 uppercase tracking-widest mb-3">Ekler</p>
                  <div className="space-y-2">
                    {msg.fileUrls.map((url, i) => (
                      <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors border border-white/5 px-4 py-2 hover:border-white/20">
                        <Paperclip className="w-3.5 h-3.5" />
                        <span className="truncate">Ek Dosya {i + 1}</span>
                        <ExternalLink className="w-3 h-3 flex-shrink-0 ml-auto" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions & Notes */}
            <div className="space-y-6">
              <div>
                <p className="text-xs text-gray-700 uppercase tracking-widest mb-3">Durum Güncelle</p>
                <div className="space-y-1.5">
                  {Object.entries(STATUS_LABELS).map(([key, { label }]) => (
                    <button
                      key={key}
                      onClick={() => setStatus(key)}
                      className={`w-full text-left px-4 py-2.5 text-xs uppercase tracking-widest border transition-all ${
                        msg.status === key
                          ? 'border-white/20 text-white bg-white/5'
                          : 'border-white/5 text-gray-600 hover:text-white hover:border-white/15'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-700 uppercase tracking-widest mb-3">Dahili Not</p>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={4}
                  className="w-full bg-black border border-white/10 text-white px-3 py-3 text-xs focus:outline-none focus:border-white/30 resize-none placeholder:text-gray-700"
                  placeholder="Dahili not ekleyin..."
                />
                <button
                  onClick={saveNotes}
                  disabled={savingNotes}
                  className="mt-2 w-full px-4 py-2 border border-white/10 text-gray-500 hover:text-white hover:border-white/30 text-xs uppercase tracking-widest transition-all disabled:opacity-40"
                >
                  {savingNotes ? 'Kaydediliyor...' : 'Notu Kaydet'}
                </button>
              </div>

              <a
                href={`mailto:${msg.email}?subject=Re: Temurgen İletişim`}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white text-black text-xs font-semibold uppercase tracking-widest hover:bg-gray-100 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                E-posta ile Yanıtla
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MessagesManager() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.ContactMessage.list('-created_date', 200);
    setMessages(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === 'all' ? messages : messages.filter(m => m.status === filter);
  const newCount = messages.filter(m => m.status === 'new').length;

  return (
    <div className="p-8 lg:p-12">
      {/* Header */}
      <div className="flex items-end justify-between mb-12 pb-8 border-b border-white/5">
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-2">Yönetim</p>
          <h2 className="text-3xl font-black text-white">İletişim Mesajları</h2>
          <p className="text-sm text-gray-600 mt-2">
            {messages.length} mesaj
            {newCount > 0 && <span className="ml-3 text-white font-semibold">{newCount} yeni</span>}
          </p>
        </div>
        <button onClick={load} className="p-2 text-gray-600 hover:text-white transition-colors" title="Yenile">
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex border-b border-white/5 mb-8">
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`relative px-5 py-3.5 text-xs uppercase tracking-widest border-b-2 transition-all ${
              filter === f.key ? 'border-white text-white' : 'border-transparent text-gray-600 hover:text-gray-300'
            }`}
          >
            {f.label}
            {f.key === 'new' && newCount > 0 && (
              <span className="ml-2 text-xs bg-white text-black px-1.5 py-0.5 font-bold">{newCount}</span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-32">
          <div className="w-5 h-5 border-2 border-white/10 border-t-white rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-32 text-center border border-white/5">
          <Mail className="w-10 h-10 text-white/5 mx-auto mb-4" />
          <p className="text-gray-700 text-xs uppercase tracking-widest">
            {messages.length === 0 ? 'Henüz mesaj yok.' : 'Bu kategoride mesaj yok.'}
          </p>
        </div>
      ) : (
        <div className="border border-white/5">
          {filtered.map(msg => (
            <MessageRow key={msg.id} msg={msg} onStatusChange={load} />
          ))}
        </div>
      )}
    </div>
  );
}