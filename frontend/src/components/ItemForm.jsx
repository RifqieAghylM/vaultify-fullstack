import { useState } from 'react';

const AI_URL = 'http://localhost:3000/ai/parse-collection';

export default function ItemForm({ onAddItem, token }) {
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Diecast');
  const [kondisi, setKondisi] = useState('MIB');
  const [harga, setHarga] = useState('');

  // State khusus fitur AI Smart-Fill
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [isAiDraft, setIsAiDraft] = useState(false);

  const handleGenerateDraft = async () => {
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setAiError('');
    setIsAiDraft(false);

    try {
      const res = await fetch(AI_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: aiPrompt }),
      });

      const data = await res.json();

      if (!res.ok) {
        const msg = Array.isArray(data.message) ? data.message.join(', ') : data.message;
        setAiError(msg || 'Gagal memproses teks dengan AI');
        return;
      }

      // Isi form sebagai draf (Human-in-the-loop: belum disimpan ke database)
      setNama(data.nama);
      setKategori(data.kategori);
      setKondisi(data.kondisi);
      setHarga(String(data.harga));
      setIsAiDraft(true);
    } catch {
      setAiError('Tidak dapat terhubung ke server AI');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddItem({
      nama,
      kategori,
      kondisi,
      harga: Number(harga),
    });
    setNama('');
    setHarga('');
    setAiPrompt('');
    setIsAiDraft(false);
  };

  return (
    <div style={{ background: '#fff', padding: '1.25rem', borderRadius: '8px', marginBottom: '1.5rem', color: '#0f172a' }}>
      {/* Panel AI Smart-Fill */}
      <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', padding: '0.9rem', borderRadius: '6px', marginBottom: '1.2rem' }}>
        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.4rem', color: '#1e3a8a' }}>
          ✨ Isi Otomatis dengan AI (Smart-Fill Draf)
        </label>
        <textarea
          rows="2"
          placeholder="Contoh: Jual santai Hot Wheels Porsche 911 GT3 kondisi segel baru mulus harga 185000"
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
          style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #93c5fd', marginBottom: '0.5rem', boxSizing: 'border-box' }}
        />
        <button
          type="button"
          onClick={handleGenerateDraft}
          disabled={aiLoading || aiPrompt.trim().length < 5}
          style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '0.45rem 0.9rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {aiLoading ? 'Menganalisis Teks...' : 'Buat Draf dari Teks'}
        </button>

        {aiError && (
          <p style={{ color: '#dc2626', background: '#fef2f2', padding: '0.5rem', borderRadius: '4px', marginTop: '0.5rem', fontSize: '0.85rem', border: '1px solid #fecaca' }}>
            ⚠️ {aiError}
          </p>
        )}

        {isAiDraft && (
          <p style={{ color: '#92400e', background: '#fef3c7', padding: '0.5rem', borderRadius: '4px', marginTop: '0.5rem', fontSize: '0.85rem', border: '1px solid #fde68a' }}>
            📝 <strong>Draf AI siap:</strong> Periksa kembali isian form di bawah sebelum menekan tombol <strong>Tambah Koleksi</strong> untuk menyimpan ke database.
          </p>
        )}
      </div>

      <h3 style={{ marginTop: 0, textAlign: 'center' }}>Tambah Koleksi Baru</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <input
          type="text"
          placeholder="Nama Barang"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          required
          style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
        />
        <select
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
        >
          <option value="Diecast">Diecast</option>
          <option value="Action Figure">Action Figure</option>
          <option value="Trading Card">Trading Card</option>
          <option value="Komik / Manga">Komik / Manga</option>
          <option value="Lainnya">Lainnya</option>
        </select>
        <select
          value={kondisi}
          onChange={(e) => setKondisi(e.target.value)}
          style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
        >
          <option value="MIB">MIB</option>
          <option value="MOC">MOC</option>
          <option value="Near Mint">Near Mint</option>
          <option value="Loose">Loose</option>
          <option value="Used">Used</option>
        </select>
        <input
          type="number"
          placeholder="Harga Beli (Rp)"
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
          required
          style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
        />
        <button
          type="submit"
          style={{ padding: '0.65rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Tambah Koleksi
        </button>
      </form>
    </div>
  );
}