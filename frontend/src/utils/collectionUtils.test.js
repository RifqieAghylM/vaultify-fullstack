import { describe, it, expect } from 'vitest';
import {
  calculateTotalValue,
  filterCollections,
  validateCollectionInput,
} from './collectionUtils';

describe('calculateTotalValue', () => {
  it('menghitung total harga dengan benar untuk daftar item valid (happy path)', () => {
    // Arrange
    const items = [
      { id: 1, nama: 'Porsche 911 GT3', harga: 150000 },
      { id: 2, nama: 'Charizard VMAX', harga: 350000 },
    ];

    // Act
    const result = calculateTotalValue(items);

    // Assert
    expect(result).toBe(500000);
  });

  it('mengembalikan 0 jika daftar koleksi kosong (edge case)', () => {
    // Arrange
    const items = [];

    // Act
    const result = calculateTotalValue(items);

    // Assert
    expect(result).toBe(0);
  });

  it('mengabaikan harga negatif atau bukan angka agar tidak menghasilkan NaN (invalid input)', () => {
    // Arrange
    const items = [
      { id: 1, nama: 'Item Valid', harga: 200000 },
      { id: 2, nama: 'Item Minus', harga: -50000 },
      { id: 3, nama: 'Item Rusak', harga: 'bukan-angka' },
    ];

    // Act
    const result = calculateTotalValue(items);

    // Assert
    expect(result).toBe(200000);
  });
});

describe('filterCollections', () => {
  const sampleItems = [
    { id: 1, nama: 'Hot Wheels Porsche 911', kategori: 'Diecast' },
    { id: 2, nama: 'Charizard VMAX', kategori: 'Trading Card' },
    { id: 3, nama: 'Tomica Nissan GTR', kategori: 'Diecast' },
  ];

  it('menyaring koleksi berdasarkan kata kunci pencarian tanpa peduli huruf besar/kecil (happy path)', () => {
    // Arrange
    const query = 'porsche';

    // Act
    const result = filterCollections(sampleItems, query, 'Semua');

    // Assert
    expect(result).toHaveLength(1);
    expect(result[0].nama).toBe('Hot Wheels Porsche 911');
  });

  it('menyaring koleksi berdasarkan kategori spesifik (happy path)', () => {
    // Arrange
    const category = 'Diecast';

    // Act
    const result = filterCollections(sampleItems, '', category);

    // Assert
    expect(result).toHaveLength(2);
  });

  it('mengembalikan array kosong jika tidak ada data cocok atau input bukan array (edge case)', () => {
    // Arrange & Act
    const noMatch = filterCollections(sampleItems, 'Gundam', 'Semua');
    const invalidInput = filterCollections(null, 'Porsche', 'Semua');

    // Assert
    expect(noMatch).toEqual([]);
    expect(invalidInput).toEqual([]);
  });
});

describe('validateCollectionInput', () => {
  it('mengembalikan valid: true untuk input nama dan harga yang benar (happy path)', () => {
    // Arrange
    const input = { nama: 'Mini GT Supra', harga: 180000 };

    // Act
    const result = validateCollectionInput(input);

    // Assert
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('menolak nama barang yang kurang dari 3 karakter (edge case)', () => {
    // Arrange
    const input = { nama: 'HW', harga: 50000 };

    // Act
    const result = validateCollectionInput(input);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Nama barang minimal 3 karakter');
  });

  it('menolak harga 0 atau negatif (invalid input)', () => {
    // Arrange
    const input = { nama: 'Hot Wheels Civic', harga: 0 };

    // Act
    const result = validateCollectionInput(input);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Harga harus berupa angka lebih dari 0');
  });
});