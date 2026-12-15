export default function Hero({ siteContent, onScrollTo }) {
  return (
    <section id="beranda" className="hero-stage">
      <div className="container hero-stage__grid">
        <div className="hero-stage__copy">
          <h1>{siteContent.heroHeadline}</h1>
          <p className="lead">{siteContent.heroLead}</p>
          <div className="hero-stage__actions">
            <a
              href="#katalog"
              className="btn"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('katalog');
              }}
            >
              Pilih kotak bakpia
            </a>
            <a
              href="#lokasi"
              className="btn--link"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('lokasi');
              }}
            >
              Jadwal panggang harian
            </a>
          </div>
        </div>

        <div>
          <figure
            className="hero-stage__frame"
            data-slot="hero"
            data-alt="Tangan pengrajin menguleni adonan kulit bakpia di atas meja bertepung"
          >
            <img
              src="/images/baker-woman-s-hands-kneading-bread-dough-1920.jpg"
              width="1920"
              height="1282"
              alt="Tangan pengrajin menguleni adonan kulit bakpia di atas meja kayu bertepung"
              fetchPriority="high"
            />
          </figure>
          <p className="hero-stage__caption">
            <span>Dapur produksi Jl. Kemasan, Kotagede</span>
            <span>Yogyakarta</span>
          </p>
        </div>
      </div>
    </section>
  );
}
