import { useState } from 'react';
import { Icon } from './Icon';
import { useCart } from '../context/CartContext';

export default function ProductModal({ product, onClose }) {
  const [qty, setQty]       = useState(1);
  const [added, setAdded]   = useState(false);
  const { addToCart }       = useCart();
  const img = Array.isArray(product.images) ? product.images[0] : product.images;

  function handleAdd() {
    const ok = addToCart(product, qty);
    if (!ok) return;
    setAdded(true);
    setTimeout(() => { setAdded(false); onClose(); }, 1000);
  }

  function dec() { setQty(q => Math.max(1, q - 1)); }
  function inc() { setQty(q => q + 1); }

  /* close on backdrop click */
  function handleBackdrop(e) { if (e.target === e.currentTarget) onClose(); }

  const btnBase = {
    border: 'none', borderRadius: 8, fontFamily: 'inherit',
    fontWeight: 700, cursor: 'pointer', transition: 'background 0.15s',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  };

  return (
    <div
      onClick={handleBackdrop}
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(4px)', padding: '1rem' }}
    >
      <div
        style={{ background: 'var(--white)', borderRadius: 16, boxShadow: '0 24px 64px rgba(0,0,0,0.18)', width: '100%', maxWidth: 520, maxHeight: '92vh', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}
        className="anim-fade-up"
      >
        {/* Image */}
        <div style={{ position: 'relative', height: 280, background: 'var(--surface)', flexShrink: 0 }}>
          <img
            src={img}
            alt={product.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px 16px 0 0' }}
            onError={e => { e.target.src = 'https://placehold.co/520x280/EEF2FF/4F46E5?text=Product'; }}
          />
          {/* Close button */}
          <button
            onClick={onClose}
            style={{ ...btnBase, position: 'absolute', top: 12, right: 12, background: 'rgba(15,23,42,0.55)', color: '#fff', width: 34, height: 34, borderRadius: '50%' }}
          >
            <Icon name="x" size={16} />
          </button>
          {/* Price badge */}
          <span style={{ position: 'absolute', bottom: 12, left: 12, background: 'var(--brand)', color: '#fff', fontSize: '0.9rem', fontWeight: 800, padding: '4px 14px', borderRadius: 999 }}>
            ${product.price}
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: '1.5rem', flex: 1 }}>
          {/* Category */}
          {product.category?.name && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--brand-light)', color: 'var(--brand)', fontSize: '0.75rem', fontWeight: 600, padding: '3px 10px', borderRadius: 999, marginBottom: 10 }}>
              <Icon name="tag" size={12} />
              {product.category.name}
            </span>
          )}

          <h2 style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--ink)', margin: '0 0 10px', lineHeight: 1.3 }}>
            {product.title}
          </h2>

          <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.7, margin: '0 0 1.5rem' }}>
            {product.description || 'No description available.'}
          </p>

          {/* Qty stepper */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--body)' }}>Quantity</span>
            <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
              <button
                onClick={dec}
                style={{ ...btnBase, width: 36, height: 36, background: 'var(--surface)', color: qty <= 1 ? 'var(--subtle)' : 'var(--ink)', borderRadius: 0 }}
                disabled={qty <= 1}
              >
                <Icon name="minus" size={14} />
              </button>
              <span style={{ width: 48, textAlign: 'center', fontWeight: 700, fontSize: '0.95rem', color: 'var(--ink)', userSelect: 'none' }}>
                {qty}
              </span>
              <button
                onClick={inc}
                style={{ ...btnBase, width: 36, height: 36, background: 'var(--surface)', color: 'var(--ink)', borderRadius: 0 }}
              >
                <Icon name="plus" size={14} />
              </button>
            </div>
            <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
              Subtotal: <strong style={{ color: 'var(--brand)' }}>${(product.price * qty).toFixed(2)}</strong>
            </span>
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAdd}
            disabled={added}
            style={{
              ...btnBase,
              width: '100%',
              background: added ? 'var(--success)' : 'var(--brand)',
              color: '#fff',
              padding: '13px',
              fontSize: '0.95rem',
              gap: 8,
            }}
            onMouseEnter={e => { if (!added) e.currentTarget.style.background = 'var(--brand-dark)'; }}
            onMouseLeave={e => { if (!added) e.currentTarget.style.background = 'var(--brand)'; }}
          >
            {added ? (
              <><Icon name="check" size={16} /> Added to Cart</>
            ) : (
              <><Icon name="cart" size={16} /> Add to Cart</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
