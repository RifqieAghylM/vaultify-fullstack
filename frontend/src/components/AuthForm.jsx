import { useState } from 'react';

const AUTH_URL = 'http://localhost:3000/auth';

export default function AuthForm({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const endpoint = isRegister ? `${AUTH_URL}/register` : `${AUTH_URL}/login`;

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        const msg = Array.isArray(data.message) ? data.message.join(', ') : data.message;
        alert(`Error (${res.status}): ${msg}`);
        setLoading(false);
        return;
      }

      if (isRegister) {
        alert('Registrasi berhasil! Silakan login dengan akun baru Anda.');
        setIsRegister(false);
        setPassword('');
      } else {
        localStorage.setItem('vaultify_token', data.accessToken);
        onLoginSuccess(data.accessToken);
      }
    } catch (err) {
      alert('Gagal terhubung ke server backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '3rem auto', padding: '1.5rem', border: '1px solid #cbd5e1', borderRadius: '8px', background: '#fff', color: '#0f172a' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
        {isRegister ? 'Daftar Akun Vaultify' : 'Login Vaultify'}
      </h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        <input
          type="text"
          placeholder="Username (min. 3 karakter)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #94a3b8' }}
        />
        <input
          type="password"
          placeholder="Password (min. 6 karakter)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #94a3b8' }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ padding: '0.6rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {loading ? 'Memproses...' : isRegister ? 'Daftar' : 'Masuk'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' }}>
        {isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
        <button
          type="button"
          onClick={() => setIsRegister(!isRegister)}
          style={{ background: 'none', border: 'none', color: '#2563eb', textDecoration: 'underline', cursor: 'pointer' }}
        >
          {isRegister ? 'Login di sini' : 'Daftar di sini'}
        </button>
      </p>
    </div>
  );
}