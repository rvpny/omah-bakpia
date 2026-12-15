import { useState } from 'react';
import { X } from 'lucide-react';
import { COURIERS, SHIPPING_CITIES } from '../data/storeData';
import useAnimatedPresence from '../hooks/useAnimatedPresence';

const formatRp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

export default function CartCheckoutDrawer({
  open,
  cart,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToPayment,
}) {
  const [customer, setCustomer] = useState('');
  const [phone, setPhone] = useState('');
  const [cityId, setCityId] = useState(SHIPPING_CITIES[0].id);
  const [courierId, setCourierId] = useState(COURIERS[0].id);
  const [address, setAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const { rendered, shown } = useAnimatedPresence(open, 260);

  if (!rendered) return null;

  const selectedCity = SHIPPING_CITIES.find((c) => c.id === cityId) || SHIPPING_CITIES[0];
  const availableCouriers = COURIERS.filter(
    (c) => !c.jogjaOnly || selectedCity.zone === 1
  );
  const selectedCourier =
    availableCouriers.find((c) => c.id === courierId) || availableCouriers[0];

  const totalWeightGram = cart.reduce(
    (sum, item) => sum + (item.weightGram || 450) * item.qty,
    0
  );
  const chargeableKg = Math.max(1, Math.ceil(totalWeightGram / 1000));
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingCost =
    cart.length === 0
      ? 0
      : Math.round(
          selectedCourier.basePerKg *
            selectedCourier.zoneMultiplier[selectedCity.zone] *
            chargeableKg
        );
  const grandTotal = subtotal + shippingCost;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customer.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg('Lengkapi nama penerima, nomor WhatsApp, dan alamat kirim.');
      return;
    }
    setErrorMsg('');
    onProceedToPayment({
      customer: customer.trim(),
      phone: phone.trim(),
      city: selectedCity.label,
      address: address.trim(),
      courier: selectedCourier.name,
      eta: selectedCourier.eta,
      weightKg: chargeableKg,
      subtotal,
      shippingCost,
      total: grandTotal,
    });
  };

  return (
    <div
      className="backdrop"
      data-state={shown ? 'open' : 'closed'}
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang belanja dan kalkulator ongkir"
      onClick={onClose}
    >
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer__head">
          <h3>Keranjang &amp; Ongkos Kirim</h3>
          <button
            type="button"
            className="btn btn--quiet"
            aria-label="Tutup keranjang"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer__body">
          {cart.length === 0 ? (
            <p className="lead">Keranjang masih kosong. Pilih kotak bakpia di katalog.</p>
          ) : (
            <>
              <ul className="cart-list">
                {cart.map((item, idx) => (
                  <li key={`${item.id}-${item.variant}`} className="cart-item">
                    <div>
                      <strong>{item.name}</strong>
                      <div className="product-card__cat">
                        {item.variant} ({formatRp(item.price)})
                      </div>
                      <button
                        type="button"
                        className="top-banner__action"
                        onClick={() => onRemoveItem(idx)}
                      >
                        Hapus
                      </button>
                    </div>
                    <div className="qty-controls">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Kurangi jumlah ${item.name}`}
                        onClick={() => onUpdateQty(idx, -1)}
                      >
                        -
                      </button>
                      <span className="num">{item.qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Tambah jumlah ${item.name}`}
                        onClick={() => onUpdateQty(idx, 1)}
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                <div className="field-group">
                  <label htmlFor="chk-name">Nama penerima</label>
                  <input
                    id="chk-name"
                    type="text"
                    className="field-input"
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    placeholder="Nama lengkap"
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="chk-phone">Nomor WhatsApp</label>
                  <input
                    id="chk-phone"
                    type="tel"
                    className="field-input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0812-0000-0000"
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="chk-city">Kota tujuan (kalkulasi ongkir otomatis)</label>
                  <select
                    id="chk-city"
                    className="field-select"
                    value={cityId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setCityId(nextId);
                      const nextCity = SHIPPING_CITIES.find((c) => c.id === nextId);
                      if (nextCity && nextCity.zone !== 1 && courierId === 'sameday-jogja') {
                        setCourierId('jne-yes');
                      }
                    }}
                  >
                    {SHIPPING_CITIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="chk-courier">Layanan pengiriman</label>
                  <select
                    id="chk-courier"
                    className="field-select"
                    value={selectedCourier.id}
                    onChange={(e) => setCourierId(e.target.value)}
                  >
                    {availableCouriers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.eta})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="chk-address">Alamat lengkap</label>
                  <textarea
                    id="chk-address"
                    className="field-textarea"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Nama jalan, nomor rumah, kecamatan"
                    required
                  />
                </div>

                <div className="summary-box">
                  <div className="summary-row">
                    <span>Subtotal ({chargeableKg} kg)</span>
                    <span className="num">{formatRp(subtotal)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Ongkir ({selectedCourier.name})</span>
                    <span className="num">{formatRp(shippingCost)}</span>
                  </div>
                  <div className="summary-row summary-row--total">
                    <span>Total bayar</span>
                    <span className="num">{formatRp(grandTotal)}</span>
                  </div>
                </div>

                <p className="field-help" aria-live="polite">
                  {errorMsg}
                </p>

                <button type="submit" className="btn">
                  Bayar sekarang
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
