import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Icon } from './Icon';

export default function Navbar({ onCartClick }) {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const itemCount = cart.reduce((s, i) => s + i.quantity, 0);

  function handleLogout() { logout(); navigate('/login'); }

  function NavLink({ to, label }) {
    const active = pathname === to;
    return (
      <Link to={to} style={{
        color: active ? 'var(--brand)' : 'var(--body)',
        fontWeight: active ? 700 : 500,
        borderBottom: `2px solid ${active ? 'var(--brand)' : 'transparent'}`,
        paddingBottom: 2,
        textDecoration: 'none',
        fontSize: '0.88rem',
        transition: 'color 0.15s, border-color 0.15s',
      }}
        onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'var(--brand)'; }}
        onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'var(--body)'; }}
      >{label}</Link>
    );
  }

  return (
    <nav style={{ background: 'var(--white)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 40 }}>
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 1.25rem', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ background: 'var(--brand)', color: '#fff', borderRadius: 8, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="bag" size={16} color="#fff" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--ink)' }}>
            Toko<span style={{ color: 'var(--brand)' }}>Happy</span>
          </span>
        </Link>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {user?.role === 'member' && (
            <>
              <NavLink to="/about"    label="About" />
              <NavLink to="/products" label="Products" />
              <button
                onClick={onCartClick}
                style={{ position: 'relative', background: 'var(--brand)', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 16px', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6, transition: 'background 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--brand-dark)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--brand)'; }}
              >
                <Icon name="cart" size={15} color="#fff" />
                Cart
                {itemCount > 0 && (
                  <span style={{ position: 'absolute', top: -6, right: -6, background: 'var(--danger)', color: '#fff', fontSize: 10, fontWeight: 700, width: 18, height: 18, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {itemCount}
                  </span>
                )}
              </button>
            </>
          )}

          {user && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 28, height: 28, background: 'var(--brand-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="user" size={14} color="var(--brand)" />
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--body)', fontWeight: 600 }}>{user.username}</span>
              </div>
              <button
                onClick={handleLogout}
                style={{ background: 'none', border: '1.5px solid var(--border)', borderRadius: 7, padding: '5px 12px', fontSize: '0.82rem', fontWeight: 600, color: 'var(--muted)', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 5, transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--danger)'; e.currentTarget.style.color = 'var(--danger)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}
              >
                <Icon name="logout" size={13} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
