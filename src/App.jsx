import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { CraftProcess, DeliveryFacts } from './components/CraftFactsAndProcess';
import ProductCatalog from './components/ProductCatalog';
import { Footer, VisitSection } from './components/VisitAndFooter';
import CartCheckoutDrawer from './components/CartCheckoutDrawer';
import PaymentGatewayModal from './components/PaymentGatewayModal';
import {
  TransactionToast,
  TransactionTrackerModal,
} from './components/TransactionNotifBar';
import LiveChatWidget from './components/LiveChatWidget';
import AdminPanel from './components/AdminPanel';
import {
  CATALOG_PRODUCTS,
  DEFAULT_SITE_CONTENT,
  INITIAL_CHAT,
  INITIAL_ORDERS,
} from './data/storeData';

function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [adminMode, setAdminMode] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  const [siteContent, setSiteContent] = useState(() =>
    loadLS('ob_content', DEFAULT_SITE_CONTENT)
  );
  const [products, setProducts] = useState(() =>
    loadLS('ob_products', CATALOG_PRODUCTS)
  );
  const [orders, setOrders] = useState(() =>
    loadLS('ob_orders', INITIAL_ORDERS)
  );
  const [chatMessages, setChatMessages] = useState(() =>
    loadLS('ob_chat', INITIAL_CHAT)
  );
  const [cart, setCart] = useState([]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDraft, setCheckoutDraft] = useState(null);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const openMobileMenu = () => {
    setCartOpen(false);
    setTrackerOpen(false);
    setChatOpen(false);
    setMobileMenuOpen(true);
  };

  const openCart = () => {
    setMobileMenuOpen(false);
    setTrackerOpen(false);
    setChatOpen(false);
    setCartOpen(true);
  };

  const openTracker = () => {
    setMobileMenuOpen(false);
    setCartOpen(false);
    setChatOpen(false);
    setTrackerOpen(true);
  };

  const toggleChat = () => {
    setMobileMenuOpen(false);
    setCartOpen(false);
    setTrackerOpen(false);
    setChatOpen((o) => !o);
  };

  useEffect(() => {
    localStorage.setItem('ob_content', JSON.stringify(siteContent));
  }, [siteContent]);

  useEffect(() => {
    localStorage.setItem('ob_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ob_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('ob_chat', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(''), 4000);
    return () => clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    if (adminMode) return;
    const ids = ['beranda', 'pengiriman', 'katalog', 'proses', 'lokasi'];
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveSection('lokasi');
        return;
      }
      const y = window.scrollY + 140;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= y) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [adminMode]);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) => c.id === item.id && c.variant === item.variant
      );
      if (idx >= 0) {
        return prev.map((c, i) => (i === idx ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setToastMsg(`${item.name} (${item.variant}) ditambahkan ke keranjang.`);
  };

  const handleUpdateQty = (idx, delta) => {
    setCart((prev) =>
      prev
        .map((c, i) => (i === idx ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const handleRemoveItem = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleProceedToPayment = (draft) => {
    setCartOpen(false);
    setCheckoutDraft(draft);
  };

  const handleConfirmPaid = (gateway, paymentMethod) => {
    const newOrder = {
      id: 'OB-' + String(Date.now()).slice(-4),
      customer: checkoutDraft.customer,
      phone: checkoutDraft.phone,
      city: checkoutDraft.city,
      address: checkoutDraft.address,
      courier: checkoutDraft.courier,
      items: cart.map((c) => `${c.name} (${c.variant}) x${c.qty}`).join(', '),
      subtotal: checkoutDraft.subtotal,
      shippingCost: checkoutDraft.shippingCost,
      total: checkoutDraft.total,
      gateway,
      paymentMethod,
      status: 'Lunas (Terverifikasi)',
      createdAt: 'Baru saja',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCheckoutDraft(null);
    setTrackerOpen(true);
    setToastMsg(
      `Pembayaran ${newOrder.id} melalui ${gateway} (${paymentMethod}) berstatus Lunas.`
    );
  };

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    setToastMsg(`Status transaksi ${orderId} diperbarui ke ${nextStatus}.`);
  };

  const handleSendUserChat = (text) => {
    const now = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const userMsg = { id: 'u-' + Date.now(), sender: 'user', text, time: now };
    setChatMessages((prev) => [...prev, userMsg]);
  };

  const handleSendAdminReply = (text) => {
    const now = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setChatMessages((prev) => [
      ...prev,
      { id: 'a-' + Date.now(), sender: 'admin', text, time: now },
    ]);
    setToastMsg('Balasan live chat terkirim ke storefront.');
  };

  if (adminMode) {
    return (
      <>
        <AdminPanel
          siteContent={siteContent}
          onUpdateContent={(next) => {
            setSiteContent(next);
            setToastMsg('Konten storefront berhasil diperbarui.');
          }}
          products={products}
          onAddProduct={(p) => {
            setProducts((prev) => [p, ...prev]);
            setToastMsg('Produk baru ditambahkan.');
          }}
          onDeleteProduct={(id) => {
            setProducts((prev) => prev.filter((p) => p.id !== id));
            setToastMsg('Produk dihapus.');
          }}
          onUpdatePrice={(id, price) =>
            setProducts((prev) =>
              prev.map((p) => (p.id === id ? { ...p, price } : p))
            )
          }
          orders={orders}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          chatMessages={chatMessages}
          onSendAdminReply={handleSendAdminReply}
          onBackToStore={() => setAdminMode(false)}
        />
        <TransactionToast
          message={toastMsg}
          onDismiss={() => setToastMsg('')}
        />
      </>
    );
  }

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <>
      <Navbar
        siteContent={siteContent}
        activeSection={activeSection}
        onScrollTo={scrollToSection}
        cartCount={cartCount}
        mobileOpen={mobileMenuOpen}
        onOpenMobileMenu={openMobileMenu}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onOpenCart={openCart}
        onOpenTracker={openTracker}
        onOpenAdmin={() => {
          setMobileMenuOpen(false);
          setCartOpen(false);
          setChatOpen(false);
          setAdminMode(true);
        }}
      />

      <main>
        <Hero siteContent={siteContent} onScrollTo={scrollToSection} />
        <DeliveryFacts />
        <ProductCatalog products={products} onAddToCart={handleAddToCart} />
        <CraftProcess />
        <VisitSection
          siteContent={siteContent}
          onOpenChat={() => {
            setMobileMenuOpen(false);
            setCartOpen(false);
            setTrackerOpen(false);
            setChatOpen(true);
          }}
        />
      </main>

      <Footer
        siteContent={siteContent}
        onScrollTo={scrollToSection}
        onOpenAdmin={() => {
          setMobileMenuOpen(false);
          setCartOpen(false);
          setChatOpen(false);
          setAdminMode(true);
        }}
        onOpenTracker={openTracker}
      />

      <CartCheckoutDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToPayment={handleProceedToPayment}
      />

      <PaymentGatewayModal
        draft={checkoutDraft}
        onClose={() => setCheckoutDraft(null)}
        onConfirmPaid={handleConfirmPaid}
      />

      <TransactionTrackerModal
        open={trackerOpen}
        orders={orders}
        onClose={() => setTrackerOpen(false)}
      />

      <LiveChatWidget
        open={chatOpen}
        hideFab={mobileMenuOpen || cartOpen || trackerOpen || Boolean(checkoutDraft)}
        onToggle={toggleChat}
        messages={chatMessages}
        onSendMessage={handleSendUserChat}
      />

      <TransactionToast
        message={toastMsg}
        onDismiss={() => setToastMsg('')}
      />
    </>
  );
}
