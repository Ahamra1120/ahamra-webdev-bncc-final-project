import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Icon } from './Icon';

const EMPTY = { fullName: '', phone: '', email: '', address: '', bankAccount: '' };

const inputStyle = (hasError) => ({
  width: '100%',
  border: `1.5px solid ${hasError ? 'var(--danger)' : 'var(--border)'}`,
  borderRadius: 8,
  padding: '9px 12px',
  fontSize: '0.875rem',
  fontFamily: 'inherit',
  outline: 'none',
  color: 'var(--ink)',
  transition: 'border-color 0.15s',
});

export default function CheckoutModal({ onClose, onSuccess }) {
  const { user }  = useAuth();
  const { total } = useCart();
  const [form,   setForm]   = useState(EMPTY);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.fullName.trim())                           e.fullName    = 'Full name is required';
    if (!form.phone.trim())                              e.phone       = 'Phone number is required';
    if (!form.email.trim())                              e.email       = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email))           e.email       = 'Invalid email address';
    if (!form.address.trim())                            e.address     = 'Address is required';
    if (!form.bankAccount.trim())                        e.bankAccount = 'Bank account is required';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSuccess(form.fullName, total);
  }

  function change(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }

  const FIELDS = [
    { label: 'Full Name',           field: 'fullName',    type: 'text',  placeholder: 'John Doe',              icon: 'user' },
    { label: 'Phone Number',        field: 'phone',       type: 'tel',   placeholder: '+62 812 3456 7890',     icon: 'phone' },
    { label: 'Email Address',       field: 'email',       type: 'email', placeholder: 'john@example.com',      icon: 'mail' },
    { label: 'Home Address',        field: 'address',     type: 'text',  placeholder: 'Jl. Contoh No. 1',     icon: 'home' },
    { label: 'Bank Account Number', field: 'bankAccount', type: 'text',  placeholder: '1234567890',            icon: 'creditCard' },
  ];

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(15,23,42,0.45)', backdropFilter: 'blur(4px)', padding: '1rem' }}>
      <div style={{ background: 'var(--white)', borderRadius: 14, boxShadow: '0 24px 64px rgba(0,0,0,0.16)', width: '100%', maxWidth: 440, maxHeight: '92vh', overflowY: 'auto' }} className="anim-fade-up">

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="creditCard" size={18} color="var(--brand)" />
            <h2 style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--ink)', margin: 0 }}>Checkout</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--subtle)', display: 'flex', padding: 4, borderRadius: 6 }}>
            <Icon name="x" size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          {/* Username (readonly) */}
          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--body)', marginBottom: 6 }}>Username</label>
            <input type="text" value={user?.username || ''} disabled
              style={{ ...inputStyle(false), background: 'var(--surface)', color: 'var(--muted)' }} />
          </div>

          {/* Dynamic fields */}
          {FIELDS.map(({ label, field, type, placeholder, icon }) => (
            <div key={field}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.82rem', fontWeight: 600, color: 'var(--body)', marginBottom: 6 }}>
                <Icon name={icon} size={13} color="var(--muted)" /> {label}
              </label>
              <input
                type={type}
                value={form[field]}
                onChange={e => change(field, e.target.value)}
                placeholder={placeholder}
                style={inputStyle(!!errors[field])}
                onFocus={e  => { if (!errors[field]) e.target.style.borderColor = 'var(--brand)'; }}
                onBlur={e   => { if (!errors[field]) e.target.style.borderColor = 'var(--border)'; }}
              />
              {errors[field] && <p style={{ color: 'var(--danger)', fontSize: '0.75rem', margin: '4px 0 0' }}>{errors[field]}</p>}
            </div>
          ))}

          {/* Total + submit */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--muted)', fontWeight: 500 }}>Total Payment</span>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--brand)' }}>${total.toFixed(2)}</span>
            </div>
            <button type="submit"
              style={{ width: '100%', background: 'var(--brand)', color: '#fff', border: 'none', borderRadius: 8, padding: '12px', fontWeight: 700, fontSize: '0.95rem', fontFamily: 'inherit', cursor: 'pointer', transition: 'background 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--brand-dark)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--brand)'; }}>
              Confirm Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
