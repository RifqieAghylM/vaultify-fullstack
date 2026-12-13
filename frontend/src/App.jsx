import { useState, useEffect, useMemo, useCallback } from 'react';
import Header from './components/Header';
import Summary from './components/Summary';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import QuoteWidget from './components/QuoteWidget';
import AuthForm from './components/AuthForm';
import { useDebounce } from './hooks/useDebounce';
import {
  calculateTotalValue,
  filterCollections,
  validateCollectionInput,
} from './utils/collectionUtils';

const API_URL = 'http://localhost:3000/collections';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('vaultify_token') || '');
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  // Optimisasi 1: Debouncing input pencarian agar tidak memproses tiap ketikan (300ms)
  const debouncedSearch = useDebounce(searchQuery, 300);

  const getAuthHeaders = useCallback(
    () => ({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const handleLogout = useCallback(() => {
    localStorage.removeItem('vaultify_token');
    setToken('');
    setItems([]);
  }, []);

  const fetchCollections = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        handleLogout();
        return;
      }
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error('Gagal mengambil data koleksi:', err);
    }
  }, [token, handleLogout]);

  useEffect(() => {
    fetchCollections();
  }, [fetchCollections]);

  const handleAddItem = useCallback(
    async (newItem) => {
      const validation = validateCollectionInput(newItem);
      if (!validation.valid) {
        alert(validation.errors.join(', '));
        return;
      }

      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: getAuthHeaders(),
          body: JSON.stringify({
            nama: newItem.nama,
            kategori: newItem.kategori,
            kondisi: newItem.kondisi,
            harga: Number(newItem.harga),
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          alert(Array.isArray(data.message) ? data.message.join(', ') : data.message);
          return;
        }
        setItems((prev) => [data, ...prev]);
      } catch (err) {
        alert('Gagal terhubung ke server backend');
      }
    },
    [getAuthHeaders]
  );

  const handleUpdateKondisi = useCallback(
    async (id, kondisiBaru) => {
      try {
        const res = await fetch(`${API_URL}/${id}`, {
          method: 'PATCH',
          headers: getAuthHeaders(),
          body: JSON.stringify({ kondisi: kondisiBaru }),
        });
        if (res.ok) {
          const updated = await res.json();
          setItems((prev) => prev.map((item) => (item.id === id ? updated : item)));
        }
      } catch (err) {
        console.error('Gagal memperbarui data:', err);
      }
    },
    [getAuthHeaders]
  );

  const handleDeleteItem = useCallback(
    async (id) => {
      try {
        const res = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          setItems((prev) => prev.filter((item) => item.id !== id));
        }
      } catch (err) {
        console.error('Gagal menghapus data:', err);
      }
    },
    [token]
  );

  // Optimisasi 2: useMemo untuk mencegah kalkulasi & filtering ulang yang tidak perlu
  const totalValue = useMemo(() => calculateTotalValue(items), [items]);
  const filteredItems = useMemo(
    () => filterCollections(items, debouncedSearch, selectedCategory),
    [items, debouncedSearch, selectedCategory]
  );

  if (!token) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
        <Header />
        <AuthForm onLoginSuccess={(newToken) => setToken(newToken)} />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <Header />
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '0.5rem 1rem 0' }}>
        <button
          onClick={handleLogout}
          style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '0.4rem 0.9rem', borderRadius: '4px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>
      <main style={{ padding: '1rem' }}>
        <Summary totalItems={items.length} totalValue={totalValue} />
        <QuoteWidget />
        <ItemForm onAddItem={handleAddItem} token={token} />

        {/* Filter & Pencarian dengan Debounce */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Cari nama koleksi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ flex: 1, minWidth: '200px', padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Diecast">Diecast</option>
            <option value="Action Figure">Action Figure</option>
            <option value="Trading Card">Trading Card</option>
            <option value="Komik / Manga">Komik / Manga</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>

        <ItemList
          items={filteredItems}
          onDeleteItem={handleDeleteItem}
          onUpdateKondisi={handleUpdateKondisi}
        />
      </main>
    </div>
  );
}