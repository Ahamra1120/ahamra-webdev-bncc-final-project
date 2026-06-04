import { Icon } from './Icon';

export default function SuccessModal({ message, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(15,23,42,0.45)', backdropFilter: 'blur(4px)', padding: '1rem' }}>
      <div style={{ background: 'var(--white)', borderRadius: 16, boxShadow: '0 24px 64px rgba(0,0,0,0.16)', width: '100%', maxWidth: 380, padding: '2.5rem 2rem', textAlign: 'center' }} className="anim-fade-up">

        <div style={{ width: 64, height: 64, background: '#DCFCE7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
          <Icon name="checkCircle" size={28} color="var(--success)" strokeWidth={2} />
        </div>

        <h2 style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--ink)', margin: '0 0 10px' }}>Order Placed!</h2>
        <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.9rem', margin: '0 0 1.75rem' }}>{message}</p>

        <button onClick={onClose}
          style={{ background: 'var(--brand)', color: '#fff', border: 'none', borderRadius: 8, padding: '11px 32px', fontWeight: 700, fontSize: '0.95rem', fontFamily: 'inherit', cursor: 'pointer', transition: 'background 0.15s', display: 'inline-flex', alignItems: 'center', gap: 8 }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--brand-dark)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--brand)'; }}>
          <Icon name="bag" size={15} /> Continue Shopping
        </button>
      </div>
    </div>
  );
}
