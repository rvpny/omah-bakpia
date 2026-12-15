export const DEFAULT_SITE_CONTENT = {
  brandName: 'Omah Bakpia',
  announcement: 'Panggang dua kali setiap pagi di Kotagede dan kirim ke seluruh Jawa serta kota besar Indonesia',
  heroHeadline: 'Bakpia panggang hangat dari Kotagede',
  heroLead:
    'Kulit tipis berlipat dengan isian kacang hijau kupas, kumbu hitam, dan cokelat panggang dalam kemasan kedap udara.',
  address: 'Jl. Kemasan No. 42, Kotagede, Yogyakarta 55173',
  hours: 'Setiap hari, 07.00 - 21.00 WIB',
  whatsapp: '6281722334455',
  phoneDisplay: '+62 817-2233-4455',
};

export const CATEGORIES = ['Semua', 'Bakpia Panggang', 'Kue Kotagede', 'Paket Oleh-oleh'];

export const CATALOG_PRODUCTS = [
  {
    id: 1,
    name: 'Bakpia Kacang Hijau Kupas',
    category: 'Bakpia Panggang',
    price: 48000,
    weightGram: 450,
    description: 'Kacang hijau kupas kukus dan santan kelapa.',
    variants: ['Kotak isi 10', 'Kotak isi 15', 'Kotak isi 20'],
    variantDelta: { 'Kotak isi 10': 0, 'Kotak isi 15': 22000, 'Kotak isi 20': 42000 },
    image: '/images/cardamom-buns-1920.jpg',
    imageAlt: 'Bakpia panggang hangat disajikan di atas wadah kain dapur',
  },
  {
    id: 2,
    name: 'Bakpia Kumbu Hitam Gula Jawa',
    category: 'Bakpia Panggang',
    price: 52000,
    weightGram: 450,
    description: 'Kacang tolo hitam dengan gula kelapa.',
    variants: ['Kotak isi 10', 'Kotak isi 15', 'Kotak isi 20'],
    variantDelta: { 'Kotak isi 10': 0, 'Kotak isi 15': 24000, 'Kotak isi 20': 46000 },
    image: '/images/gateau-sur-un-plateau-au-benin-01-1920.jpg',
    imageAlt: 'Barisan kue panggang hangat di atas loyang gelap dari oven',
  },
  {
    id: 3,
    name: 'Bakpia Cokelat Panggang',
    category: 'Bakpia Panggang',
    price: 54000,
    weightGram: 450,
    description: 'Pasta kakao Gunungkidul berbalut kulit berlapis.',
    variants: ['Kotak isi 10', 'Kotak isi 15'],
    variantDelta: { 'Kotak isi 10': 0, 'Kotak isi 15': 25000 },
    image: '/images/aldea-dessert-plating-1920.jpg',
    imageAlt: 'Sajian cokelat panggang gelap di atas piring batu',
  },
  {
    id: 4,
    name: 'Kipo & Kue Kembang Waru',
    category: 'Kue Kotagede',
    price: 42000,
    weightGram: 350,
    description: 'Enten kelapa muda dengan aroma pandan.',
    variants: ['Besek 12 buah', 'Besek 24 buah'],
    variantDelta: { 'Besek 12 buah': 0, 'Besek 24 buah': 38000 },
    image: '/images/castella-002-1920.jpg',
    imageAlt: 'Potongan kue tradisional lembut di samping secangkir teh hangat',
  },
  {
    id: 5,
    name: 'Bakpia Matcha & Teh Hijau',
    category: 'Kue Kotagede',
    price: 58000,
    weightGram: 420,
    description: 'Krim teh hijau panggang lembut.',
    variants: ['Kotak isi 10', 'Kotak isi 15'],
    variantDelta: { 'Kotak isi 10': 0, 'Kotak isi 15': 26000 },
    image: '/images/matcha-tea-latte-with-rosetta-latte-art-1920.jpg',
    imageAlt: 'Cangkir teh hijau hangat di atas meja kayu',
  },
  {
    id: 6,
    name: 'Hantaran Kotagede Tiga Rasa',
    category: 'Paket Oleh-oleh',
    price: 145000,
    weightGram: 1200,
    description: 'Tiga kotak vakum siap kirim luar pulau.',
    variants: ['3 Kotak (isi 30)', '4 Kotak (isi 40)'],
    variantDelta: { '3 Kotak (isi 30)': 0, '4 Kotak (isi 40)': 45000 },
    image: '/images/kneading-chapati-dough-04-1920.jpg',
    imageAlt: 'Pengrajin menggiling adonan kulit bakpia di atas meja kayu bertepung',
  },
];

export const SHIPPING_CITIES = [
  { id: 'jogja', label: 'DI Yogyakarta (Kota / Sleman / Bantul)', zone: 1 },
  { id: 'jateng', label: 'Solo / Semarang / Magelang', zone: 2 },
  { id: 'jabar', label: 'Bandung / Cirebon / Bogor', zone: 3 },
  { id: 'jakarta', label: 'Jakarta / Tangerang / Bekasi', zone: 3 },
  { id: 'jatim', label: 'Surabaya / Malang / Sidoarjo', zone: 3 },
  { id: 'luar-jawa', label: 'Bali / Medan / Makassar / Balikpapan', zone: 4 },
];

export const COURIERS = [
  { id: 'sameday-jogja', name: 'Kurir Omah Bakpia (Same-Day Jogja)', eta: 'Tiba hari ini (khusus DIY)', basePerKg: 12000, zoneMultiplier: { 1: 1, 2: 99, 3: 99, 4: 99 }, jogjaOnly: true },
  { id: 'jne-yes', name: 'JNE YES (Yakin Esok Sampai)', eta: '1 hari kerja', basePerKg: 18000, zoneMultiplier: { 1: 1, 2: 1.2, 3: 1.6, 4: 2.6 } },
  { id: 'jnt-express', name: 'J&T Express Reguler', eta: '2-3 hari kerja', basePerKg: 12000, zoneMultiplier: { 1: 0.9, 2: 1.1, 3: 1.35, 4: 2.2 } },
  { id: 'sicepat-best', name: 'SiCepat BEST', eta: '1-2 hari kerja', basePerKg: 15000, zoneMultiplier: { 1: 1, 2: 1.15, 3: 1.5, 4: 2.4 } },
];

export const PAYMENT_GATEWAYS = [
  { id: 'midtrans', name: 'Midtrans' },
  { id: 'xendit', name: 'Xendit' },
  { id: 'duitku', name: 'Duitku' },
  { id: 'tripay', name: 'Tripay' },
];

export const PAYMENT_METHODS = [
  { id: 'qris', name: 'QRIS Instan', group: 'QRIS', note: 'Scan dari aplikasi bank atau e-wallet' },
  { id: 'va-bca', name: 'Virtual Account BCA', group: 'Virtual Account', note: 'Verifikasi otomatis dalam hitungan detik' },
  { id: 'va-mandiri', name: 'Virtual Account Mandiri', group: 'Virtual Account', note: 'Verifikasi otomatis 24 jam' },
  { id: 'va-bni', name: 'Virtual Account BNI / BRI / BSI', group: 'Virtual Account', note: 'Pilih bank tujuan saat konfirmasi' },
  { id: 'ewallet-gopay', name: 'GoPay / OVO / DANA / ShopeePay', group: 'E-Wallet', note: 'Pembayaran langsung dari dompet digital' },
  { id: 'retail', name: 'Alfamart / Indomaret', group: 'Gerai Retail', note: 'Bayar tunai di kasir dengan kode bayar' },
];

export const ORDER_STATUS_FLOW = [
  'Menunggu Pembayaran',
  'Lunas (Terverifikasi)',
  'Diproses Dapur',
  'Dikirim Kurir',
  'Selesai',
];

export const INITIAL_ORDERS = [
  {
    id: 'OB-4102',
    customer: 'Sari Wulandari (Contoh)',
    phone: '0812-0000-0101',
    city: 'Jakarta / Tangerang / Bekasi',
    address: 'Jl. Kemang Timur No. 14, Jakarta Selatan',
    courier: 'JNE YES (Yakin Esok Sampai)',
    items: 'Bakpia Kacang Hijau Kupas (Kotak isi 15) x2',
    subtotal: 140000,
    shippingCost: 29000,
    total: 169000,
    gateway: 'Midtrans',
    paymentMethod: 'QRIS Instan',
    status: 'Diproses Dapur',
    createdAt: 'Contoh data',
  },
];

export const INITIAL_CHAT = [
  {
    id: 'c1',
    sender: 'admin',
    text: 'Selamat datang di Omah Bakpia Kotagede. Silakan tanya stok panggang hari ini atau estimasi kirim luar kota.',
    time: '08.00',
  },
];

export const BAKE_SCHEDULE = [
  { slot: 'Pagi', time: '06.30 WIB', detail: 'Kacang Hijau, Kumbu Hitam, Kipo' },
  { slot: 'Siang', time: '10.30 WIB', detail: 'Bakpia Cokelat dan Teh Hijau' },
  { slot: 'Ekspedisi', time: '14.00 WIB', detail: 'Hantaran dan paket luar kota' },
  { slot: 'Sore', time: '17.30 WIB', detail: 'Ambil hangat langsung di toko' },
];

export const PHOTO_CREDITS = [
  { author: 'Shixart1985', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Baker_woman%27s_hands_kneading_bread_dough.jpg' },
  { author: 'Anna.Massini', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Kneading_bread_by_hand.jpg' },
  { author: 'Ocdp', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Castella_002.jpg' },
  { author: 'Adoscam', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:G%C3%A2teau_sur_un_plateau_au_B%C3%A9nin_01.jpg' },
  { author: 'W.carter', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Cardamom_buns.jpg' },
  { author: 'Edsel Little', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Aldea_dessert_plating.jpg' },
  { author: 'Irvan Ary Maulana', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Matcha_tea_latte_with_rosetta_latte_art.jpg' },
  { author: 'Ssemmanda will', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Kneading_Chapati_Dough_04.jpg' },
];
