import { useState, useEffect } from 'react';
import Header from './components/Header';
import Summary from './components/Summary';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import QuoteWidget from './components/QuoteWidget';

const API_URL = 'http://localhost:3000/collections';

export default function App() {
  const [items, setItems] = useState([]);

  const fetchCollections = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error('Gagal mengambil data koleksi:', err);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  const handleAddItem = async (newItem) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
        headers: { 'Content-Type': 'application/json' },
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
      });
      if (res.ok) {
        setItems(items.filter((item) => item.id !== id));
      }
    } catch (err) {
      console.error('Gagal menghapus data:', err);
    }
  };

  const totalValue = items.reduce((acc, curr) => acc + curr.harga, 0);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <Header />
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