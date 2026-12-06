import { useState, useEffect } from 'react';
import Header from './components/Header';
import Summary from './components/Summary';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import QuoteWidget from './components/QuoteWidget';
import AuthForm from './components/AuthForm';

const API_URL = 'http://localhost:3000/collections';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('vaultify_token') || '');
  const [items, setItems] = useState([]);

  const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  });

  const handleLogout = () => {
    localStorage.removeItem('vaultify_token');
    setToken('');
    setItems([]);
  };

  const fetchCollections = async () => {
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
  };

  useEffect(() => {
    fetchCollections();
  }, [token]);

  const handleAddItem = async (newItem) => {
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
      setItems([data, ...items]);
    } catch (err) {
      alert('Gagal terhubung ke server backend');
    }
  };

  const handleUpdateKondisi = async (id, kondisiBaru) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify({ kondisi: kondisiBaru }),
      });
      if (res.ok) {
        const updated = await res.json();
        setItems(items.map((item) => (item.id === id ? updated : item)));
      }
    } catch (err) {
      console.error('Gagal memperbarui data:', err);
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setItems(items.filter((item) => item.id !== id));
      }
    } catch (err) {
      console.error('Gagal menghapus data:', err);
    }
  };

  if (!token) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
        <Header />
        <AuthForm onLoginSuccess={(newToken) => setToken(newToken)} />
      </div>
    );
  }

  const totalValue = items.reduce((acc, curr) => acc + curr.harga, 0);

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
        <ItemForm onAddItem={handleAddItem} />
        <ItemList
          items={items}
          onDeleteItem={handleDeleteItem}
          onUpdateKondisi={handleUpdateKondisi}
        />
      </main>
    </div>
  );
}