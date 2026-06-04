import { Icon } from './Icon';
import { useCart } from '../context/CartContext';

export default function CartModal({ onClose, onCheckout }) {
  const { cart, removeFromCart, total } = useCart();

  function handleBackdrop(e) { if (e.target === e.currentTarget) onClose(); }

  return (
    <div
      onClick={handleBackdrop}
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(15,23,42,0.45)', backdropFilter: 'blur(4px)', padding: '1rem' }}
    >
      <div style={{ background: 'var(--white)', borderRadius: 14, boxShadow: '0 24px 64px rgba(0,0,0,0.16)', width: '100%', maxWidth: 480, maxHeight: '85vh', display: 'flex', flexDirection: 'column' }} className="anim-fade-up">

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="cart" size={18} color="var(--brand)" />
            <h2 style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--ink)', margin: 0 }}>Your Cart</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--subtle)', display: 'flex', padding: 4, borderRadius: 6 }}>
            <Icon name="x" size={18} />
          </button>
        </div>

        {/* Items */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '1rem 1.5rem' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <div style={{ width: 56, height: 56, background: 'var(--surface)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                <Icon name="cart" size={24} color="var(--border)" />
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Your cart is empty.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {cart.map(item => {
                const img = Array.isArray(item.images) ? item.images[0] : item.images;
                return (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 10 }}>
                    <img src={img} alt={item.title}
                      style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 8, flexShrink: 0, border: '1px solid var(--border)' }}
                      onError={e => { e.target.src = 'https://placehold.co/50x50/EEF2FF/4F46E5?text=P'; }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--ink)', margin: '0 0 2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</p>
                      <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: 0 }}>${item.price} × {item.quantity}</p>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <p style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--ink)', margin: '0 0 4px' }}>${(item.price * item.quantity).toFixed(2)}</p>
                      <button onClick={() => removeFromCart(item.id)}
                        style={{ background: 'none', border: 'none', color: 'var(--danger)', fontSize: '0.72rem', cursor: 'pointer', fontFamily: 'inherit', padding: 0, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Icon name="trash" size={12} /> Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--muted)', fontWeight: 500 }}>Total</span>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--brand)' }}>${total.toFixed(2)}</span>
            </div>
            <button onClick={onCheckout}
              style={{ width: '100%', background: 'var(--brand)', color: '#fff', border: 'none', borderRadius: 8, padding: '12px', fontWeight: 700, fontSize: '0.95rem', fontFamily: 'inherit', cursor: 'pointer', transition: 'background 0.15s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--brand-dark)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--brand)'; }}>
              <Icon name="arrowRight" size={16} /> Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
