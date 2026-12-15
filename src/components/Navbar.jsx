import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import useAnimatedPresence from '../hooks/useAnimatedPresence';

const NAV_LINKS = [
  { id: 'pengiriman', label: 'Pengiriman' },
  { id: 'katalog', label: 'Katalog' },
  { id: 'proses', label: 'Proses dapur' },
  { id: 'lokasi', label: 'Jadwal & lokasi' },
];

export default function Navbar({
  siteContent,
  activeSection,
  onScrollTo,
  cartCount,
  mobileOpen,
  onOpenMobileMenu,
  onCloseMobileMenu,
  onOpenCart,
  onOpenTracker,
  onOpenAdmin,
}) {
  const navLinksRef = useRef(null);
  const linkRefs = useRef({});
  const [indicator, setIndicator] = useState({ x: 0, width: 0, visible: false });
  const { rendered: mobileRendered, shown: mobileShown } = useAnimatedPresence(mobileOpen, 260);

  useEffect(() => {
    const updateIndicator = () => {
      const container = navLinksRef.current;
      const activeEl = linkRefs.current[activeSection];
      if (!container || !activeEl) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      setIndicator({
        x: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  const handleLink = (e, id) => {
    e.preventDefault();
    onCloseMobileMenu();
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

          <nav ref={navLinksRef} className="site-nav__links" aria-label="Navigasi utama">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                onClick={(e) => handleLink(e, item.id)}
                className={`site-nav__link ${
                  activeSection === item.id ? 'is-active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
            <span
              className="site-nav__indicator"
              aria-hidden="true"
              style={{
                opacity: indicator.visible ? 1 : 0,
                transform: `translateX(${indicator.x}px) scaleX(${indicator.width / 100})`,
              }}
            />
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
            onClick={onOpenMobileMenu}
          >
            <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </header>

      {mobileRendered && (
        <div
          className="backdrop"
          data-state={mobileShown ? 'open' : 'closed'}
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          onClick={onCloseMobileMenu}
        >
          <div className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer__head">
              <span className="brand-mark">{siteContent.brandName}</span>
              <button
                type="button"
                className="btn btn--quiet"
                aria-label="Tutup menu"
                onClick={onCloseMobileMenu}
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
                  onCloseMobileMenu();
                  onOpenTracker();
                }}
              >
                Lacak pesanan
              </button>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  onCloseMobileMenu();
                  onOpenCart();
                }}
              >
                Keranjang ({cartCount})
              </button>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  onCloseMobileMenu();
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
