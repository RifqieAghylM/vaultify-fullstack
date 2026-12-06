/**
 * 1. KONTRAK FUNGSI: calculateTotalValue(items)
 * - Seharusnya: Menjumlahkan properti `harga` yang bernilai angka positif dari seluruh item dalam array.
 * - Tidak seharusnya: Menghasilkan NaN, error saat input bukan array/kosong, atau menjumlahkan harga negatif/tidak valid.
 */
export function calculateTotalValue(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return 0;
  }

  return items.reduce((total, item) => {
    const price = Number(item?.harga);
    if (Number.isNaN(price) || price < 0) {
      return total;
    }
    return total + price;
  }, 0);
}

/**
 * 2. KONTRAK FUNGSI: filterCollections(items, searchQuery, category)
 * - Seharusnya: Mengembalikan daftar item yang namanya mengandung `searchQuery` (case-insensitive)
 *   dan sesuai dengan `category` (jika kategori bukan 'Semua').
 * - Tidak seharusnya: Mengubah array asli (mutasi), sensitif terhadap huruf besar/kecil, atau crash jika input kosong.
 */
export function filterCollections(items, searchQuery = '', category = 'Semua') {
  if (!Array.isArray(items)) {
    return [];
  }

  const normalizedQuery = String(searchQuery || '').trim().toLowerCase();

  return items.filter((item) => {
    const itemName = String(item?.nama || '').toLowerCase();
    const matchesQuery = normalizedQuery === '' || itemName.includes(normalizedQuery);
    const matchesCategory = category === 'Semua' || !category || item?.kategori === category;

    return matchesQuery && matchesCategory;
  });
}

/**
 * 3. KONTRAK FUNGSI: validateCollectionInput(input)
 * - Seharusnya: Mengembalikan `{ valid: true, errors: [] }` jika nama minimal 3 karakter dan harga angka > 0.
 * - Tidak seharusnya: Meloloskan nama kosong/terlalu pendek, harga <= 0, atau harga bukan angka.
 */
export function validateCollectionInput(input) {
  const errors = [];

  if (!input || typeof input !== 'object') {
    return { valid: false, errors: ['Data input tidak valid'] };
  }

  const nama = String(input.nama || '').trim();
  const harga = Number(input.harga);

  if (nama.length < 3) {
    errors.push('Nama barang minimal 3 karakter');
  }

  if (Number.isNaN(harga) || harga <= 0) {
    errors.push('Harga harus berupa angka lebih dari 0');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}