import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';
import ProductModal from '../components/ProductModal';

const PRODUCTS_URL = 'https://api.escuelajs.co/api/v1/products?offset=0&limit=40';

export default function ProductsPage() {
  const [products,  setProducts]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState('');
  const [search,    setSearch]    = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [selected,  setSelected]  = useState(null); // product for modal

  useEffect(() => {
    fetch(PRODUCTS_URL)
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false); })
      .catch(() => { setError('Failed to load products.'); setLoading(false); });
  }, []);

  /* derive unique category names */
  const categories = ['All', ...Array.from(
    new Set(products.map(p => p.category?.name).filter(Boolean))
  )];

  const filtered = products.filter(p => {
    const matchSearch = p.title?.toLowerCase().includes(search.toLowerCase());
    const matchTag    = activeTag === 'All' || p.category?.name === activeTag;
    return matchSearch && matchTag;
  });

  if (loading) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
      <div style={{ width: 40, height: 40, border: '3px solid var(--brand-light)', borderTopColor: 'var(--brand)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
      <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Loading products…</p>
    </div>
  );

  if (error) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: 'var(--danger)' }}>{error}</p>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface)' }}>

      {/* Page header */}
      <div style={{ background: 'var(--brand)', color: '#fff', padding: '3rem 1.5rem 2.5rem', textAlign: 'center' }}>
        <h1 style={{ fontWeight: 800, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', margin: '0 0 8px' }}>Our Products</h1>
        <p style={{ opacity: 0.75, margin: 0, fontSize: '0.95rem' }}>Discover amazing products at unbeatable prices</p>
      </div>

      {/* Search + filter bar */}
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '1.5rem 1.25rem 0' }}>
        {/* Search input */}
        <div style={{ position: 'relative', marginBottom: '1rem' }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--subtle)', display: 'flex', pointerEvents: 'none' }}>
            <Icon name="search" size={16} />
          </span>
          <input
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: '100%', border: '1.5px solid var(--border)', borderRadius: 10, padding: '10px 14px 10px 40px', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', background: 'var(--white)', color: 'var(--ink)', transition: 'border-color 0.15s' }}
            onFocus={e => { e.target.style.borderColor = 'var(--brand)'; }}
            onBlur={e  => { e.target.style.borderColor = 'var(--border)'; }}
          />
        </div>

        {/* Category filter tags */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted)', marginRight: 4 }}>
            <Icon name="filter" size={13} /> Filter:
          </span>
          {categories.map(cat => {
            const active = activeTag === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveTag(cat)}
                style={{
                  border: `1.5px solid ${active ? 'var(--brand)' : 'var(--border)'}`,
                  background: active ? 'var(--brand)' : 'var(--white)',
                  color: active ? '#fff' : 'var(--body)',
                  borderRadius: 999,
                  padding: '5px 14px',
                  fontSize: '0.8rem',
                  fontWeight: active ? 700 : 500,
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = 'var(--brand)'; e.currentTarget.style.color = 'var(--brand)'; } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--body)'; } }}
              >
                {cat}
              </button>
            );
          })}
          <span style={{ marginLeft: 'auto', fontSize: '0.82rem', color: 'var(--muted)' }}>
            {filtered.length} items
          </span>
        </div>
      </div>

      {/* Product grid */}
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 1.25rem 4rem' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <Icon name="package" size={40} color="var(--border)" style={{ display: 'block', margin: '0 auto 12px' }} />
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>No products found.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
            {filtered.map(product => {
              const img = Array.isArray(product.images) ? product.images[0] : product.images;
              return (
                <div
                  key={product.id}
                  onClick={() => setSelected(product)}
                  style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 12, overflow: 'hidden', cursor: 'pointer', transition: 'box-shadow 0.2s, border-color 0.2s, transform 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(79,70,229,0.12)'; e.currentTarget.style.borderColor = 'var(--brand)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  {/* Image */}
                  <div style={{ height: 180, background: 'var(--surface)', overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={img}
                      alt={product.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.35s' }}
                      onError={e => { e.target.src = 'https://placehold.co/300x180/EEF2FF/4F46E5?text=Product'; }}
                    />
                    <span style={{ position: 'absolute', top: 10, right: 10, background: 'var(--brand)', color: '#fff', fontSize: '0.75rem', fontWeight: 700, padding: '3px 10px', borderRadius: 999 }}>
                      ${product.price}
                    </span>
                  </div>

                  {/* Info */}
                  <div style={{ padding: '0.9rem 1rem 1rem' }}>
                    {product.category?.name && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'var(--brand-light)', color: 'var(--brand)', fontSize: '0.7rem', fontWeight: 600, padding: '2px 8px', borderRadius: 999, marginBottom: 6 }}>
                        <Icon name="tag" size={10} />
                        {product.category.name}
                      </span>
                    )}
                    <h3 style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--ink)', margin: '0 0 8px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.45 }}>
                      {product.title}
                    </h3>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--brand)' }}>${product.price}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 500 }}>
                        <Icon name="eye" size={13} /> View
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Product detail modal */}
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
