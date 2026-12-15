import { useState } from 'react';
import { CATEGORIES, ORDER_STATUS_FLOW } from '../data/storeData';

const formatRp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

export default function AdminPanel({
  siteContent,
  onUpdateContent,
  products,
  onAddProduct,
  onDeleteProduct,
  onUpdatePrice,
  orders,
  onUpdateOrderStatus,
  chatMessages,
  onSendAdminReply,
  onBackToStore,
}) {
  const [tab, setTab] = useState('orders');
  const [contentForm, setContentForm] = useState(siteContent);
  const [newProd, setNewProd] = useState({
    name: '',
    category: CATEGORIES[1],
    price: '',
    description: '',
  });
  const [replyText, setReplyText] = useState('');

  const handleSaveContent = (e) => {
    e.preventDefault();
    onUpdateContent(contentForm);
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProd.name.trim() || !newProd.price) return;
    onAddProduct({
      id: Date.now(),
      name: newProd.name.trim(),
      category: newProd.category,
      price: Number(newProd.price),
      weightGram: 450,
      description: newProd.description.trim() || 'Varian kue panggang harian Omah Bakpia.',
      variants: ['Kotak isi 10', 'Kotak isi 15'],
      variantDelta: { 'Kotak isi 10': 0, 'Kotak isi 15': 22000 },
      image: '/images/cardamom-buns-1920.jpg',
      imageAlt: newProd.name.trim(),
    });
    setNewProd({ name: '', category: CATEGORIES[1], price: '', description: '' });
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onSendAdminReply(replyText.trim());
    setReplyText('');
  };

  return (
    <div className="admin-shell">
      <div className="container">
        <div className="admin-header">
          <div>
            <h2>Panel Admin {siteContent.brandName}</h2>
            <p className="product-card__cat">
              Kelola konten toko, katalog produk, status transaksi real-time, dan balasan live chat.
            </p>
          </div>
          <button type="button" className="btn btn--quiet" onClick={onBackToStore}>
            Kembali ke toko
          </button>
        </div>

        <div className="admin-tabs" role="tablist" aria-label="Menu panel admin">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'orders'}
            className={`tab-btn ${tab === 'orders' ? 'is-active' : ''}`}
            onClick={() => setTab('orders')}
          >
            Pesanan &amp; Ongkir ({orders.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'products'}
            className={`tab-btn ${tab === 'products' ? 'is-active' : ''}`}
            onClick={() => setTab('products')}
          >
            Kelola Produk ({products.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'cms'}
            className={`tab-btn ${tab === 'cms' ? 'is-active' : ''}`}
            onClick={() => setTab('cms')}
          >
            Konten CMS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'chat'}
            className={`tab-btn ${tab === 'chat' ? 'is-active' : ''}`}
            onClick={() => setTab('chat')}
          >
            Inbox Live Chat ({chatMessages.length})
          </button>
        </div>

        {tab === 'orders' && (
          <div className="admin-panel">
            <h3 style={{ marginBottom: 'var(--space-md)' }}>Daftar Pesanan &amp; Status Transaksi</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Pelanggan</th>
                    <th>Barang</th>
                    <th>Kurir &amp; Ongkir</th>
                    <th>Gateway &amp; Total</th>
                    <th>Status Real-time</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="num">{o.id}</td>
                      <td>
                        <strong>{o.customer}</strong>
                        <div className="product-card__cat">{o.city}</div>
                      </td>
                      <td>{o.items}</td>
                      <td>
                        {o.courier || 'Reguler'}
                        <div className="product-card__cat">{formatRp(o.shippingCost)}</div>
                      </td>
                      <td className="num">
                        {formatRp(o.total)}
                        <div className="product-card__cat">
                          {o.gateway || 'Midtrans'} ({o.paymentMethod})
                        </div>
                      </td>
                      <td>
                        <label htmlFor={`st-${o.id}`} className="visually-hidden">
                          Status pesanan {o.id}
                        </label>
                        <select
                          id={`st-${o.id}`}
                          className="field-select"
                          value={o.status}
                          onChange={(e) => onUpdateOrderStatus(o.id, e.target.value)}
                        >
                          {ORDER_STATUS_FLOW.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'products' && (
          <>
            <form className="admin-panel" onSubmit={handleCreateProduct}>
              <h3 style={{ marginBottom: 'var(--space-md)' }}>Tambah Produk Baru</h3>
              <div className="admin-form-grid">
                <div className="field-group">
                  <label htmlFor="np-name">Nama produk</label>
                  <input
                    id="np-name"
                    type="text"
                    className="field-input"
                    value={newProd.name}
                    onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                    required
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="np-cat">Kategori</label>
                  <select
                    id="np-cat"
                    className="field-select"
                    value={newProd.category}
                    onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                  >
                    {CATEGORIES.filter((c) => c !== 'Semua').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label htmlFor="np-price">Harga dasar (Rp)</label>
                  <input
                    id="np-price"
                    type="number"
                    className="field-input"
                    value={newProd.price}
                    onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                    required
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="np-desc">Deskripsi singkat</label>
                  <input
                    id="np-desc"
                    type="text"
                    className="field-input"
                    value={newProd.description}
                    onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="btn">
                Simpan produk
              </button>
            </form>

            <div className="admin-panel">
              <h3 style={{ marginBottom: 'var(--space-md)' }}>Daftar Produk Toko</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Produk</th>
                      <th>Kategori</th>
                      <th>Harga Dasar</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td>{p.name}</td>
                        <td>{p.category}</td>
                        <td>
                          <label htmlFor={`pr-${p.id}`} className="visually-hidden">
                            Harga {p.name}
                          </label>
                          <input
                            id={`pr-${p.id}`}
                            type="number"
                            className="field-input"
                            style={{ width: '140px' }}
                            value={p.price}
                            onChange={(e) => onUpdatePrice(p.id, Number(e.target.value || 0))}
                          />
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn btn--quiet"
                            onClick={() => onDeleteProduct(p.id)}
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === 'cms' && (
          <form className="admin-panel" onSubmit={handleSaveContent}>
            <h3 style={{ marginBottom: 'var(--space-md)' }}>Pengaturan Konten Storefront</h3>
            <div className="admin-form-grid">
              <div className="field-group">
                <label htmlFor="cms-brand">Nama brand</label>
                <input
                  id="cms-brand"
                  type="text"
                  className="field-input"
                  value={contentForm.brandName}
                  onChange={(e) => setContentForm({ ...contentForm, brandName: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label htmlFor="cms-hours">Jam operasional</label>
                <input
                  id="cms-hours"
                  type="text"
                  className="field-input"
                  value={contentForm.hours}
                  onChange={(e) => setContentForm({ ...contentForm, hours: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label htmlFor="cms-head">Judul utama hero</label>
                <input
                  id="cms-head"
                  type="text"
                  className="field-input"
                  value={contentForm.heroHeadline}
                  onChange={(e) => setContentForm({ ...contentForm, heroHeadline: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label htmlFor="cms-addr">Alamat toko</label>
                <input
                  id="cms-addr"
                  type="text"
                  className="field-input"
                  value={contentForm.address}
                  onChange={(e) => setContentForm({ ...contentForm, address: e.target.value })}
                />
              </div>
            </div>
            <div className="field-group" style={{ marginBottom: 'var(--space-md)' }}>
              <label htmlFor="cms-lead">Kalimat pembuka hero</label>
              <textarea
                id="cms-lead"
                className="field-textarea"
                value={contentForm.heroLead}
                onChange={(e) => setContentForm({ ...contentForm, heroLead: e.target.value })}
              />
            </div>
            <button type="submit" className="btn">
              Simpan perubahan CMS
            </button>
          </form>
        )}

        {tab === 'chat' && (
          <div className="admin-panel">
            <h3 style={{ marginBottom: 'var(--space-md)' }}>Riwayat Live Chat Pembeli</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>
              {chatMessages.map((m) => (
                <div
                  key={m.id}
                  className={`chat-msg ${m.sender === 'user' ? 'chat-msg--user' : 'chat-msg--admin'}`}
                >
                  <strong>{m.sender === 'user' ? 'Pembeli' : 'Admin'}</strong>: {m.text}{' '}
                  <small style={{ opacity: 0.7 }}>({m.time})</small>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendReply} style={{ display: 'flex', gap: 'var(--space-sm)' }}>
              <label htmlFor="adm-chat-reply" className="visually-hidden">
                Balas pesan pembeli
              </label>
              <input
                id="adm-chat-reply"
                type="text"
                className="field-input"
                style={{ flex: 1 }}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Tulis balasan untuk widget live chat pembeli"
              />
              <button type="submit" className="btn">
                Kirim balasan
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
