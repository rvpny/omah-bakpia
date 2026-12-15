import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'katalog', label: 'Katalog' },
  { id: 'proses', label: 'Proses dapur' },
  { id: 'pengiriman', label: 'Pengiriman' },
  { id: 'lokasi', label: 'Jadwal & lokasi' },
];

export default function Navbar({
  siteContent,
  activeSection,
  onScrollTo,
  cartCount,
  onOpenCart,
  onOpenTracker,
  onOpenAdmin,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onScrollTo(id);
  };

  return (
    <>
      <div className="top-banner">
        <div className="container top-banner__inner">
          <span>{siteContent.announcement}</span>
          <a
            href="#lacak-pesanan"
            className="top-banner__action"
            onClick={(e) => {
              e.preventDefault();
              onOpenTracker();
            }}
          >
            Lacak status pesanan
          </a>
        </div>
      </div>

      <header className="site-nav">
        <div className="container site-nav__inner">
          <a
            href="#beranda"
            className="brand-mark"
            aria-label={`${siteContent.brandName} beranda`}
            onClick={(e) => handleLink(e, 'beranda')}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="9" cy="12" r="2.2" />
              <circle cx="15" cy="12" r="2.2" />
            </svg>
            <span>{siteContent.brandName}</span>
          </a>

          <nav className="site-nav__links" aria-label="Navigasi utama">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLink(e, item.id)}
                className={`site-nav__link ${
                  activeSection === item.id ? 'is-active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-nav__actions">
            <button
              type="button"
              className="btn btn--quiet"
              onClick={onOpenAdmin}
            >
              Panel Admin
            </button>
            <button
              type="button"
              className="btn btn--quiet"
              onClick={onOpenCart}
              aria-label={`Buka keranjang belanja, ${cartCount} barang`}
            >
              <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Keranjang</span>
              <span className="cart-count">{cartCount}</span>
            </button>
          </div>

          <button
            type="button"
            className="btn btn--quiet mobile-menu-btn"
            aria-label="Buka menu navigasi"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="backdrop" role="dialog" aria-modal="true" aria-label="Menu navigasi">
          <div className="drawer">
            <div className="drawer__head">
              <span className="brand-mark">{siteContent.brandName}</span>
              <button
                type="button"
                className="btn btn--quiet"
                aria-label="Tutup menu"
                onClick={() => setMobileOpen(false)}
              >
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <div className="drawer__body">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="btn btn--quiet"
                  onClick={(e) => handleLink(e, item.id)}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTracker();
                }}
              >
                Lacak pesanan
              </button>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
              >
                Keranjang ({cartCount})
              </button>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
              >
                Panel Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
