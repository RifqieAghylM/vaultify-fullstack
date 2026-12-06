export default function ItemCard({ item, onDelete, onUpdateKondisi }) {
  const nextKondisi =
    item.kondisi === 'MIB'
      ? 'Near Mint'
      : item.kondisi === 'Near Mint'
      ? 'Loose'
      : 'MIB';

  return (
    <div style={{ border: '1px solid #e2e8f0', padding: '1rem', borderRadius: '8px', marginBottom: '0.5rem' }}>
      <h4>{item.nama}</h4>
      <p>Kategori: {item.kategori} | Kondisi: <strong>{item.kondisi}</strong></p>
      <p>Harga Beli: Rp {item.harga.toLocaleString('id-ID')}</p>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <button
          onClick={() => onUpdateKondisi(item.id, nextKondisi)}
          style={{ background: '#f59e0b', color: '#fff', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}
        >
          Ubah ke {nextKondisi}
        </button>
        <button
          onClick={() => onDelete(item.id)}
          style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}
        >
          Hapus
        </button>
      </div>
    </div>
  );
}