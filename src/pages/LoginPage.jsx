import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const { login }   = useAuth();
  const navigate    = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) { setError('Please fill in all fields.'); return; }
    const role = login(username, password);
    navigate(role === 'admin' ? '/admin' : '/about');
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div style={{ width: '100%', maxWidth: 420 }} className="anim-fade-up">

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span style={{ background: 'var(--brand)', color: '#fff', borderRadius: 12, width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.25rem' }}>T</span>
            <span style={{ fontWeight: 800, fontSize: '1.75rem', color: 'var(--ink)' }}>
              Toko<span style={{ color: 'var(--brand)' }}>Happy</span>
            </span>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Your one-stop happy shopping destination</p>
        </div>

        {/* Card */}
        <div style={{ background: 'var(--white)', borderRadius: 16, border: '1px solid var(--border)', padding: '2rem' }}>
          <h2 style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--ink)', marginBottom: '1.5rem', marginTop: 0 }}>Sign in to your account</h2>

          {error && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: 'var(--danger)', borderRadius: 8, padding: '10px 14px', marginBottom: '1rem', fontSize: '0.85rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { label: 'Username', value: username, setter: setUsername, type: 'text',     placeholder: 'Enter username' },
              { label: 'Password', value: password, setter: setPassword, type: 'password', placeholder: 'Enter password' },
            ].map(({ label, value, setter, type, placeholder }) => (
              <div key={label}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--body)', marginBottom: 6 }}>{label}</label>
                <input
                  type={type}
                  value={value}
                  onChange={e => { setter(e.target.value); setError(''); }}
                  placeholder={placeholder}
                  style={{ width: '100%', border: '1.5px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.15s', color: 'var(--ink)' }}
                  onFocus={e  => { e.target.style.borderColor = 'var(--brand)'; }}
                  onBlur={e   => { e.target.style.borderColor = 'var(--border)'; }}
                />
              </div>
            ))}

            <button
              type="submit"
              style={{ background: 'var(--brand)', color: '#fff', border: 'none', borderRadius: 8, padding: '11px', fontWeight: 700, fontSize: '0.95rem', fontFamily: 'inherit', cursor: 'pointer', marginTop: 4, transition: 'background 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--brand-dark)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--brand)'; }}
            >
              Sign In
            </button>
          </form>

          <p style={{ textAlign: 'center', color: 'var(--subtle)', fontSize: '0.78rem', marginTop: '1.25rem', marginBottom: 0 }}>
            Hint: <strong style={{ color: 'var(--muted)' }}>admin / admin</strong> for admin access
          </p>
        </div>
      </div>
    </div>
  );
}
