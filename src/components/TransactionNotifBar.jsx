import { X } from 'lucide-react';
import { ORDER_STATUS_FLOW } from '../data/storeData';

const formatRp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

export function TransactionToast({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="toast-bar" role="status" aria-live="polite">
      <span>{message}</span>
      <button
        type="button"
        className="toast-bar__close"
        aria-label="Tutup notifikasi"
        onClick={onDismiss}
      >
        <X size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  );
}

export function TransactionTrackerModal({ open, orders, onClose }) {
  if (!open) return null;
  const latest = orders[0];

  return (
    <div
      className="backdrop backdrop--center"
      role="dialog"
      aria-modal="true"
      aria-label="Lacak status transaksi real-time"
    >
      <div className="modal-panel">
        <div className="modal-panel__head">
          <div>
            <h3>Status transaksi terkini</h3>
            <span className="product-card__cat">
              Diperbarui langsung saat status diubah di Panel Admin
            </span>
          </div>
          <button
            type="button"
            className="btn btn--quiet"
            aria-label="Tutup pelacak pesanan"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {!latest ? (
          <p className="lead">Belum ada transaksi tercatat.</p>
        ) : (
          <>
            <div className="summary-box">
              <div className="summary-row">
                <span>Nomor pesanan</span>
                <span className="num">{latest.id}</span>
              </div>
              <div className="summary-row">
                <span>Penerima</span>
                <span>{latest.customer}</span>
              </div>
              <div className="summary-row">
                <span>Pesanan</span>
                <span>{latest.items}</span>
              </div>
              <div className="summary-row">
                <span>Pembayaran</span>
                <span>
                  {latest.gateway || 'Midtrans'} ({latest.paymentMethod})
                </span>
              </div>
              <div className="summary-row summary-row--total">
                <span>Total</span>
                <span className="num">{formatRp(latest.total)}</span>
              </div>
            </div>

            <ul className="timeline-list">
              {ORDER_STATUS_FLOW.map((step, idx) => {
                const currentIdx = ORDER_STATUS_FLOW.indexOf(latest.status);
                const done = idx <= currentIdx;
                return (
                  <li
                    key={step}
                    className={`timeline-row ${done ? 'is-done' : ''}`}
                  >
                    <span>{step}</span>
                    <span className="num">{done ? 'Selesai' : 'Menunggu'}</span>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
