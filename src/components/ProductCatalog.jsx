import { useState } from 'react';
import { CATEGORIES } from '../data/storeData';

const formatRp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

export default function ProductCatalog({ products, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariant, setSelectedVariant] = useState({});

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === 'Semua' || p.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const getVariant = (p) => selectedVariant[p.id] || p.variants[0];

  const getPrice = (p) => {
    const v = getVariant(p);
    const delta = (p.variantDelta && p.variantDelta[v]) || 0;
    return p.price + delta;
  };

  return (
    <section id="katalog" className="catalog-sec">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2>Pilihan bakpia dan kue harian</h2>
            <p className="lead" style={{ marginTop: 'var(--space-sm)' }}>
              Pilih varian isi per kotak lalu hitung ongkos kirim langsung di keranjang.
            </p>
          </div>
        </div>

        <div className="catalog-toolbar">
          <div className="tab-row" role="tablist" aria-label="Filter kategori produk">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`tab-btn ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div>
            <label htmlFor="catalog-search" className="visually-hidden">
              Cari produk
            </label>
            <input
              id="catalog-search"
              type="search"
              className="field-input catalog-search"
              placeholder="Cari bakpia atau kue"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="lead">Produk dengan kata kunci tersebut tidak ditemukan.</p>
        ) : (
          <div className="catalog-grid">
            {filtered.map((p) => {
              const variant = getVariant(p);
              const unitPrice = getPrice(p);
              return (
                <article key={p.id} className="product-card">
                  <figure
                    className="product-card__media"
                    data-slot={`product-${p.id}`}
                    data-alt={p.imageAlt}
                  >
                    <img
                      src={p.image}
                      width="1920"
                      height="1280"
                      alt={p.imageAlt}
                      decoding="async"
                    />
                  </figure>
                  <div className="product-card__body">
                    <h3>{p.name}</h3>
                    <p className="product-card__desc">{p.description}</p>

                    <div className="product-card__controls">
                      <label htmlFor={`var-${p.id}`} className="visually-hidden">
                        Pilih ukuran {p.name}
                      </label>
                      <select
                        id={`var-${p.id}`}
                        className="field-select"
                        value={variant}
                        onChange={(e) =>
                          setSelectedVariant((prev) => ({
                            ...prev,
                            [p.id]: e.target.value,
                          }))
                        }
                      >
                        {p.variants.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>

                      <div className="product-card__foot">
                        <span className="product-card__price">{formatRp(unitPrice)}</span>
                        <button
                          type="button"
                          className="btn btn--quiet"
                          onClick={() =>
                            onAddToCart({
                              id: p.id,
                              name: p.name,
                              variant,
                              price: unitPrice,
                              weightGram: p.weightGram || 450,
                            })
                          }
                        >
                          Tambah
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
