import { useState } from 'react';

const DELIVERY_FACTS = [
  {
    title: 'Kemasan vakum',
    desc: 'Disegel rapat setelah dingin agar tahan tujuh hari.',
  },
  {
    title: 'Ongkir otomatis',
    desc: 'Same-day Yogyakarta atau ekspedisi terhitung di keranjang.',
  },
  {
    title: 'Bayar instan',
    desc: 'QRIS, Virtual Account bank, dompet digital, dan gerai retail.',
  },
  {
    title: 'Lacak & chat',
    desc: 'Status transaksi dan obrolan dapur terhubung langsung.',
  },
];

const CRAFT_STAGES = [
  {
    num: '01',
    title: 'Pengulenan adonan dua lapis',
    desc: 'Adonan minyak dan air digiling tipis agar kulit renyah.',
    image: '/images/kneading-bread-by-hand-1920.jpg',
    width: 1920,
    height: 1662,
    alt: 'Pengrajin menguleni adonan di atas papan kayu bertepung',
  },
  {
    num: '02',
    title: 'Isian di wajan tembaga',
    desc: 'Kacang kupas diaduk bersama gula kelapa tanpa pengawet.',
    image: '/images/kneading-chapati-dough-04-1920.jpg',
    width: 1920,
    height: 1444,
    alt: 'Proses menggiling adonan tipis di atas meja kayu',
  },
  {
    num: '03',
    title: 'Panggang sesuai kloter',
    desc: 'Pesanan sebelum 14.00 WIB langsung dikirim hari sama.',
    image: '/images/castella-002-1920.jpg',
    width: 1920,
    height: 1275,
    alt: 'Kue panggang lembut disajikan hangat bersama teh',
  },
];

export function DeliveryFacts() {
  return (
    <section id="pengiriman" className="facts-band">
      <div className="container facts-band__grid">
        <div>
          <h2>Pengiriman dan jaminan kemasan</h2>
          <p className="lead" style={{ marginTop: 'var(--space-md)' }}>
            Disiapkan dari Kotagede untuk dimakan hangat di rumah atau dikirim sebagai hantaran.
          </p>
        </div>

        <ul className="facts-list">
          {DELIVERY_FACTS.map((item) => (
            <li key={item.title} className="facts-list__row">
              <span className="facts-list__title">{item.title}</span>
              <span className="facts-list__desc">{item.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CraftProcess() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CRAFT_STAGES[activeIdx];

  return (
    <section id="proses" className="craft-sec">
      <div className="container craft-grid">
        <div className="craft-visual">
          <figure
            className="craft-visual__frame"
            data-slot="craft"
            data-alt={current.alt}
          >
            <img
              src={current.image}
              width={current.width}
              height={current.height}
              alt={current.alt}
              decoding="async"
            />
          </figure>
          <p className="hero-stage__caption">
            <span>{current.title}</span>
            <span className="num">{current.num}</span>
          </p>
        </div>

        <div>
          <h2>Tiga tahap di dapur Kotagede</h2>
          <p className="lead" style={{ marginBlock: 'var(--space-md) var(--space-lg)' }}>
            Setiap batch digiling, diisi, dan dipanggang secara bertahap setiap hari.
          </p>
          <div className="tab-row" role="tablist" aria-label="Pilih tahap dapur" style={{ marginBottom: 'var(--space-xl)' }}>
            {CRAFT_STAGES.map((step, idx) => (
              <button
                key={step.num}
                type="button"
                role="tab"
                className={`tab-btn ${activeIdx === idx ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                aria-selected={activeIdx === idx}
              >
                Tahap {step.num}
              </button>
            ))}
          </div>
          <div className="craft-steps">
            {CRAFT_STAGES.map((step, idx) => (
              <article
                key={step.num}
                className={`craft-step ${activeIdx === idx ? 'is-active' : ''}`}
              >
                <span className="craft-step__num">{step.num}</span>
                <h3>{step.title}</h3>
                <p className="craft-step__desc">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
