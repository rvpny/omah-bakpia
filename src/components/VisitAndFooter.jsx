import { BAKE_SCHEDULE } from '../data/storeData';

export function VisitSection({ siteContent, onOpenChat }) {
  return (
    <section id="lokasi" className="visit-sec">
      <div className="container visit-grid">
        <div className="visit-details">
          <h2>Kunjungi toko di Kotagede</h2>
          <p className="lead">
            Bakpia keluar dari oven sesuai jadwal di samping dan dapat langsung diambil di kasir.
          </p>

          <dl className="visit-meta">
            <div>
              <dt>Alamat</dt>
              <dd>{siteContent.address}</dd>
            </div>
            <div>
              <dt>Jam buka</dt>
              <dd>{siteContent.hours}</dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd className="num">{siteContent.phoneDisplay}</dd>
            </div>
          </dl>

          <div style={{ marginTop: 'var(--space-sm)' }}>
            <button type="button" className="btn btn--quiet" onClick={onOpenChat}>
              Buka live chat
            </button>
          </div>
        </div>

        <div>
          <table className="schedule-table">
            <thead>
              <tr>
                <th scope="col">Kloter</th>
                <th scope="col">Jam keluar oven</th>
                <th scope="col">Varian tersedia</th>
              </tr>
            </thead>
            <tbody>
              {BAKE_SCHEDULE.map((row) => (
                <tr key={row.slot}>
                  <td>{row.slot}</td>
                  <td className="num">{row.time}</td>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function Footer({ siteContent, onScrollTo, onOpenAdmin, onOpenTracker }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__mast">
          <span className="site-footer__wordmark">{siteContent.brandName}</span>
          <div className="site-footer__links">
            <a
              href="#katalog"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('katalog');
              }}
            >
              Katalog
            </a>
            <a
              href="#pengiriman"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('pengiriman');
              }}
            >
              Pengiriman
            </a>
            <a
              href="#lokasi"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('lokasi');
              }}
            >
              Lokasi
            </a>
            <a
              href="#lacak-pesanan"
              className="top-banner__action"
              onClick={(e) => {
                e.preventDefault();
                onOpenTracker();
              }}
            >
              Lacak pesanan
            </a>
            <a
              href="#panel-admin"
              className="top-banner__action"
              onClick={(e) => {
                e.preventDefault();
                onOpenAdmin();
              }}
            >
              Panel Admin
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>{siteContent.address}</span>
          <p className="site-footer__credits" data-credits>
            Photographs:{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Baker_woman%27s_hands_kneading_bread_dough.jpg" target="_blank" rel="noopener noreferrer">Shixart1985</a> (CC BY 2.0),{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Kneading_bread_by_hand.jpg" target="_blank" rel="noopener noreferrer">Anna.Massini</a> (CC BY 4.0),{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Castella_002.jpg" target="_blank" rel="noopener noreferrer">Ocdp</a> (CC0),{' '}
            <a href="https://commons.wikimedia.org/wiki/File:G%C3%A2teau_sur_un_plateau_au_B%C3%A9nin_01.jpg" target="_blank" rel="noopener noreferrer">Adoscam</a> (CC BY-SA 4.0),{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Cardamom_buns.jpg" target="_blank" rel="noopener noreferrer">W.carter</a> (CC0),{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Aldea_dessert_plating.jpg" target="_blank" rel="noopener noreferrer">Edsel Little</a> (CC BY-SA 2.0),{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Matcha_tea_latte_with_rosetta_latte_art.jpg" target="_blank" rel="noopener noreferrer">Irvan Ary Maulana</a> (CC BY-SA 4.0),{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Kneading_Chapati_Dough_04.jpg" target="_blank" rel="noopener noreferrer">Ssemmanda will</a> (CC BY-SA 4.0)
          </p>
        </div>
      </div>
    </footer>
  );
}
