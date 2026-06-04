import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';

const API        = 'https://api.escuelajs.co/api/v1/products';
const EMPTY_FORM = { title: '', price: '', description: '', categoryId: 1, images: ['https://placehold.co/300x200/EEF2FF/4F46E5?text=Product'] };

const inputStyle = {
  width: '100%', border: '1.5px solid var(--border)', borderRadius: 8,
  padding: '9px 12px', fontSize: '0.875rem', fontFamily: 'inherit',
  outline: 'none', color: 'var(--ink)', transition: 'border-color 0.15s',
};

export default function AdminPanel() {
  const [products,   setProducts]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState('');
  const [showForm,   setShowForm]   = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form,       setForm]       = useState(EMPTY_FORM);
  const [formError,  setFormError]  = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deleteId,   setDeleteId]   = useState(null);
  const [search,     setSearch]     = useState('');

  useEffect(() => { fetchProducts(); }, []);

  function fetchProducts() {
    setLoading(true);
    fetch(`${API}?offset=0&limit=40`)
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false); })
      .catch(() => { setError('Failed to load products.'); setLoading(false); });
  }

  function openAdd() {
    setEditTarget(null); setForm(EMPTY_FORM); setFormError(''); setShowForm(true);
  }

  function openEdit(p) {
    setEditTarget(p);
    setForm({ title: p.title, price: p.price, description: p.description, categoryId: p.category?.id || 1, images: p.images?.length ? p.images : EMPTY_FORM.images });
    setFormError(''); setShowForm(true);
  }

  function validateForm() {
    if (!form.title.trim())                                             return 'Title is required.';
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0) return 'Price must be a positive number.';
    if (!form.description.trim())                                       return 'Description is required.';
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const err = validateForm();
    if (err) { setFormError(err); return; }
    setSubmitting(true);
    const payload = { title: form.title, price: Number(form.price), description: form.description, categoryId: Number(form.categoryId), images: form.images };
    try {
      if (editTarget) {
        const res     = await fetch(`${API}/${editTarget.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const updated = await res.json();
        setProducts(prev => prev.map(p => p.id === editTarget.id ? { ...p, ...updated } : p));
      } else {
        const res     = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const created = await res.json();
        setProducts(prev => [created, ...prev]);
      }
      setShowForm(false);
    } catch { setFormError('Network error. Please try again.'); }
    finally { setSubmitting(false); }
  }

  async function handleDelete(id) {
    try {
      await fetch(`${API}/${id}`, { method: 'DELETE' });
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch { alert('Failed to delete.'); }
    finally { setDeleteId(null); }
  }

  const filtered = products.filter(p => p.title?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface)' }}>

      {/* Header */}
      <div style={{ background: 'var(--white)', borderBottom: '1px solid var(--border)', padding: '1.25rem 1.5rem' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h1 style={{ fontWeight: 800, fontSize: '1.35rem', color: 'var(--ink)', margin: 0 }}>Product Management</h1>
            <p style={{ color: 'var(--muted)', fontSize: '0.82rem', margin: '2px 0 0' }}>Manage your product catalog</p>
          </div>
          <button
            onClick={openAdd}
            style={{ background: 'var(--brand)', color: '#fff', border: 'none', borderRadius: 8, padding: '9px 20px', fontWeight: 700, fontSize: '0.875rem', fontFamily: 'inherit', cursor: 'pointer', transition: 'background 0.15s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6 }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--brand-dark)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--brand)'; }}
          >
            <Icon name="plus" size={15} /> Add Product
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '1.5rem 1.25rem' }}>
        {/* Search */}
        <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
          <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--subtle)', pointerEvents: 'none' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ ...inputStyle, paddingLeft: 40 }}
            onFocus={e  => { e.target.style.borderColor = 'var(--brand)'; }}
            onBlur={e   => { e.target.style.borderColor = 'var(--border)'; }}
          />
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '5rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, border: '3px solid var(--brand-light)', borderTopColor: 'var(--brand)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
            <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Loading…</p>
          </div>
        )}
        {error && <p style={{ color: 'var(--danger)', textAlign: 'center', padding: '3rem 0' }}>{error}</p>}

        {!loading && !error && (
          <div style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '10px 16px', background: 'var(--surface)', borderBottom: '1px solid var(--border)', fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>
              {filtered.length} products
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    {['Product', 'Category', 'Price', 'Actions'].map((h, i) => (
                      <th key={h} style={{ padding: '11px 16px', fontWeight: 600, color: 'var(--body)', textAlign: i === 2 ? 'right' : i === 3 ? 'center' : 'left', background: 'var(--surface)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => {
                    const img = Array.isArray(p.images) ? p.images[0] : p.images;
                    return (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <img src={img} alt={p.title} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 8, flexShrink: 0, border: '1px solid var(--border)' }}
                              onError={e => { e.target.src = 'https://placehold.co/40x40/EEF2FF/4F46E5?text=P'; }} />
                            <div style={{ minWidth: 0 }}>
                              <p style={{ fontWeight: 600, color: 'var(--ink)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 280 }}>{p.title}</p>
                              <p style={{ color: 'var(--subtle)', fontSize: '0.77rem', margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 280 }}>{p.description}</p>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px', color: 'var(--muted)' }}>{p.category?.name || '—'}</td>
                        <td style={{ padding: '12px 16px', textAlign: 'right', fontWeight: 700, color: 'var(--brand)' }}>${p.price}</td>
                        <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                          <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
                            <button onClick={() => openEdit(p)}
                              style={{ background: 'var(--brand-light)', color: 'var(--brand)', border: 'none', borderRadius: 6, padding: '5px 12px', fontSize: '0.78rem', fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', transition: 'background 0.15s', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                              onMouseEnter={e => { e.currentTarget.style.background = '#C7D2FE'; }}
                              onMouseLeave={e => { e.currentTarget.style.background = 'var(--brand-light)'; }}>
                              <Icon name="edit" size={12} /> Edit
                            </button>
                            <button onClick={() => setDeleteId(p.id)}
                              style={{ background: '#FEF2F2', color: 'var(--danger)', border: 'none', borderRadius: 6, padding: '5px 12px', fontSize: '0.78rem', fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', transition: 'background 0.15s', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                              onMouseEnter={e => { e.currentTarget.style.background = '#FECACA'; }}
                              onMouseLeave={e => { e.currentTarget.style.background = '#FEF2F2'; }}>
                              <Icon name="trash" size={12} /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(15,23,42,0.45)', backdropFilter: 'blur(4px)', padding: '1rem' }}>
          <div style={{ background: 'var(--white)', borderRadius: 14, boxShadow: '0 24px 64px rgba(0,0,0,0.16)', width: '100%', maxWidth: 480, maxHeight: '90vh', overflowY: 'auto' }} className="anim-fade-up">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
              <h2 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--ink)', margin: 0 }}>
                {editTarget ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--subtle)', lineHeight: 1 }}>&times;</button>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {formError && (
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: 'var(--danger)', borderRadius: 8, padding: '10px 14px', fontSize: '0.82rem' }}>{formError}</div>
              )}

              {[
                { label: 'Title',      field: 'title',       type: 'text',   placeholder: 'Product title' },
                { label: 'Price ($)',  field: 'price',       type: 'number', placeholder: '0.00' },
              ].map(({ label, field, type, placeholder }) => (
                <div key={field}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--body)', marginBottom: 6 }}>{label}</label>
                  <input type={type} value={form[field]} placeholder={placeholder}
                    onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                    style={inputStyle}
                    onFocus={e  => { e.target.style.borderColor = 'var(--brand)'; }}
                    onBlur={e   => { e.target.style.borderColor = 'var(--border)'; }} />
                </div>
              ))}

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--body)', marginBottom: 6 }}>Description</label>
                <textarea value={form.description} placeholder="Product description" rows={3}
                  onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
                  style={{ ...inputStyle, resize: 'none' }}
                  onFocus={e  => { e.target.style.borderColor = 'var(--brand)'; }}
                  onBlur={e   => { e.target.style.borderColor = 'var(--border)'; }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--body)', marginBottom: 6 }}>Image URL</label>
                <input type="text" value={form.images[0]} placeholder="https://…"
                  onChange={e => setForm(prev => ({ ...prev, images: [e.target.value] }))}
                  style={inputStyle}
                  onFocus={e  => { e.target.style.borderColor = 'var(--brand)'; }}
                  onBlur={e   => { e.target.style.borderColor = 'var(--border)'; }} />
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <button type="button" onClick={() => setShowForm(false)}
                  style={{ flex: 1, border: '1.5px solid var(--border)', background: 'none', borderRadius: 8, padding: '10px', fontWeight: 600, fontSize: '0.875rem', fontFamily: 'inherit', cursor: 'pointer', color: 'var(--body)', transition: 'border-color 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--brand)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
                  Cancel
                </button>
                <button type="submit" disabled={submitting}
                  style={{ flex: 1, background: 'var(--brand)', color: '#fff', border: 'none', borderRadius: 8, padding: '10px', fontWeight: 700, fontSize: '0.875rem', fontFamily: 'inherit', cursor: 'pointer', opacity: submitting ? 0.65 : 1, transition: 'background 0.15s' }}
                  onMouseEnter={e => { if (!submitting) e.currentTarget.style.background = 'var(--brand-dark)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--brand)'; }}>
                  {submitting ? 'Saving…' : editTarget ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(15,23,42,0.45)', backdropFilter: 'blur(4px)', padding: '1rem' }}>
          <div style={{ background: 'var(--white)', borderRadius: 14, boxShadow: '0 24px 64px rgba(0,0,0,0.16)', width: '100%', maxWidth: 360, padding: '2rem', textAlign: 'center' }} className="anim-fade-up">
            <div style={{ width: 56, height: 56, background: '#FEF2F2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
              <Icon name="trash" size={22} color="var(--danger)" />
            </div>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--ink)', margin: '0 0 8px' }}>Delete product?</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.875rem', margin: '0 0 1.5rem' }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setDeleteId(null)}
                style={{ flex: 1, border: '1.5px solid var(--border)', background: 'none', borderRadius: 8, padding: '10px', fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', color: 'var(--body)' }}>
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteId)}
                style={{ flex: 1, background: 'var(--danger)', color: '#fff', border: 'none', borderRadius: 8, padding: '10px', fontWeight: 700, fontFamily: 'inherit', cursor: 'pointer' }}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
