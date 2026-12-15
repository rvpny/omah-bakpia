import { useState } from 'react';
import { X } from 'lucide-react';
import { PAYMENT_GATEWAYS, PAYMENT_METHODS } from '../data/storeData';

const formatRp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

export default function PaymentGatewayModal({
  draft,
  onClose,
  onConfirmPaid,
}) {
  const [gateway, setGateway] = useState(PAYMENT_GATEWAYS[0].name);
  const [methodId, setMethodId] = useState(PAYMENT_METHODS[0].id);

  if (!draft) return null;

  const selectedMethod =
    PAYMENT_METHODS.find((m) => m.id === methodId) || PAYMENT_METHODS[0];

  return (
    <div
      className="backdrop backdrop--center"
      role="dialog"
      aria-modal="true"
      aria-label="Pembayaran otomatis payment gateway"
    >
      <div className="modal-panel">
        <div className="modal-panel__head">
          <div>
            <h3>Pembayaran otomatis</h3>
            <span className="product-card__cat">
              Penerima: {draft.customer} ({draft.city})
            </span>
          </div>
          <button
            type="button"
            className="btn btn--quiet"
            aria-label="Tutup jendela pembayaran"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="summary-box">
          <div className="summary-row">
            <span>Kurir: {draft.courier}</span>
            <span>{formatRp(draft.shippingCost)}</span>
          </div>
          <div className="summary-row summary-row--total">
            <span>Total tagihan</span>
            <span>{formatRp(draft.total)}</span>
          </div>
        </div>

        <div className="field-group">
          <label>Pilih payment gateway</label>
          <div className="gateway-grid">
            {PAYMENT_GATEWAYS.map((gw) => (
              <button
                key={gw.id}
                type="button"
                className={`tab-btn ${gateway === gw.name ? 'is-active' : ''}`}
                onClick={() => setGateway(gw.name)}
              >
                {gw.name}
              </button>
            ))}
          </div>
        </div>

        <div className="field-group">
          <label>Pilih kanal pembayaran</label>
          <div className="method-list">
            {PAYMENT_METHODS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`method-option ${methodId === m.id ? 'is-selected' : ''}`}
                onClick={() => setMethodId(m.id)}
              >
                <div>
                  <strong>{m.name}</strong>
                  <div className="product-card__cat">{m.note}</div>
                </div>
                <span className="product-card__cat">{m.group}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="summary-box">
          <div className="summary-row">
            <span>Gateway aktif</span>
            <span>{gateway}</span>
          </div>
          <div className="summary-row">
            <span>Kode bayar demo</span>
            <span className="num">880817223344</span>
          </div>
        </div>

        <button
          type="button"
          className="btn"
          onClick={() => onConfirmPaid(gateway, selectedMethod.name)}
        >
          Konfirmasi lunas
        </button>
      </div>
    </div>
  );
}
