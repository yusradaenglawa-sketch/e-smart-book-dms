import { DriverTypeOption, MaterialSlide, DriverTypeId, CategoryMaterialsMap, DriverReport, DriverStatus, OpLeadUser } from '../types';

export const DRIVER_TYPES: DriverTypeOption[] = [
  { 
    id: "passenger", 
    label: "Driver Passenger", 
    iconName: "Users", 
    desc: "Mengantar penumpang / karyawan dengan kendaraan operasional" 
  },
  { 
    id: "trade", 
    label: "Driver Trade Assistant", 
    iconName: "Handshake", 
    desc: "Mendampingi tim sales & distribusi ke outlet/toko" 
  },
  { 
    id: "mining", 
    label: "Driver Mining", 
    iconName: "HardHat", 
    desc: "Beroperasi di area tambang & lokasi kerja khusus" 
  },
];

export const INITIAL_CATEGORY_MATERIALS: CategoryMaterialsMap = {
  passenger: [
    {
      id: "pass-1",
      slideNumber: 1,
      title: "Selamat Datang & Etika Pelayanan Penumpang",
      body: "Selamat bergabung sebagai Driver Passenger armada operasional. Tugas utama Anda adalah menyajikan perjalanan aman, tepat waktu, dan nyaman bagi karyawan serta tamu perusahaan.",
      bulletPoints: [
        "Menjaga kebersihan & kerapihan interior kendaraan setiap hari.",
        "Bersikap ramah, sopan, dan menjaga kerahasiaan percakapan penumpang.",
        "Datang 15 menit lebih awal dari jadwal penjemputan yang ditentukan."
      ],
      media: "image",
      mediaLabel: "Ilustrasi Etika & Kebersihan Kendaraan Penumpang",
      calloutText: "Penting: Dilarang merokok atau menyalakan wewangian berlebih di dalam kabin penumpang.",
      layout: "split-media"
    },
    {
      id: "pass-2",
      slideNumber: 2,
      title: "SOP Keselamatan & Sabuk Pengaman",
      body: "Keselamatan jiwa penumpang adalah prioritas tertinggi. Sebelum memindahkan tuas transmisi, pastikan seluruh kondisi keamanan fisik dan administrasi kendaraan sudah diverifikasi.",
      bulletPoints: [
        "Wajib memastikan seluruh penumpang memakai sabuk pengaman.",
        "Pemeriksaan rutin tekanan angin ban, rem, dan lampu penerangan.",
        "Dilarang keras mengoperasikan ponsel atau menerima panggilan saat menyetir."
      ],
      media: "video",
      mediaLabel: "Video Peragaan Simulasi Berkendara Aman & Defensif",
      calloutText: "SOP Wajib: Kecepatan di jalan tol maksimal 80 km/jam demi kenyamanan penumpang.",
      layout: "standard"
    },
    {
      id: "pass-3",
      slideNumber: 3,
      title: "Prosedur Navigasi & Rute Perjalanan",
      body: "Mengoptimalkan rute perjalanan untuk efisiensi waktu perjalanan dan penghematan konsumsi bahan bakar operasional.",
      bulletPoints: [
        "Memeriksa kemacetan rute via aplikasi peta digital sebelum berangkat.",
        "Konfirmasi titik jemput dan titik antar kepada PIC penumpang.",
        "Menyimpan struk tol dan BBM untuk pelaporan klaim operasional resmi."
      ],
      media: "image",
      mediaLabel: "Diagram Rute & Prosedur Laporan BBM Digital",
      calloutText: "Gunakan jalur aman yang direkomendasikan sistem navigasi.",
      layout: "bullet-list"
    },
    {
      id: "pass-4",
      slideNumber: 4,
      title: "Prosedur Tanggap Darurat di Jalan",
      body: "Langkah penanganan jika terjadi kendala mesin, kemacetan parah, atau kondisi darurat medis penumpang saat dalam perjalanan.",
      bulletPoints: [
        "Nyalakan lampu hazard dan tepi kendaraan di area aman.",
        "Segera hubungi Operation Lead dan layanan derek resmi perusahaan.",
        "Pastikan penumpang dipindahkan ke kendaraan pengganti dengan aman."
      ],
      media: "video",
      mediaLabel: "Video Prosedur Penanganan Darurat Penumpang",
      calloutText: "Laporan insiden wajib dikirimkan maksimal 1x24 jam setelah kejadian.",
      layout: "full-media"
    }
  ],

  trade: [
    {
      id: "trade-1",
      slideNumber: 1,
      title: "Pengenalan Peran Driver Trade Assistant",
      body: "Sebagai Driver Trade Assistant, Anda tidak hanya mengemudikan armada distribusi, namun juga mendampingi tim Sales dalam kelancaran pengiriman ke toko dan outlet mitra.",
      bulletPoints: [
        "Membantu verifikasi jumlah barang saat muat di gudang pusat.",
        "Mendampingi tim sales saat tiba di outlet tujuan.",
        "Memastikan dokumen Surat Jalan dan Faktur lengkap dan sesuai."
      ],
      media: "image",
      mediaLabel: "Infografis Alur Pendampingan Sales & Distribusi",
      calloutText: "Periksa kelengkapan segel boks truk sebelum meninggalkan gudang.",
      layout: "split-media"
    },
    {
      id: "trade-2",
      slideNumber: 2,
      title: "Prosedur Unloading & Serah Terima Barang",
      body: "Tata cara penurunan muatan di outlet agar produk tidak rusak serta proses penandatanganan bukti terima oleh pemilik toko.",
      bulletPoints: [
        "Gunakan troli dan alat bantu muat yang disediakan di armada.",
        "Lakukan penghitungan ulang produk bersama pihak toko sebelum serah terima.",
        "Pastikan stempel dan tanda tangan penerima tercantum jelas di Surat Jalan."
      ],
      media: "video",
      mediaLabel: "Video SOP Bongkar Muat & Verifikasi Dokumen Toko",
      calloutText: "Catat setiap kasus retur atau barang rusak langsung di berita acara resmi.",
      layout: "standard"
    },
    {
      id: "trade-3",
      slideNumber: 3,
      title: "Kode Etik Keuangan & Barang Retur",
      body: "Integritas tinggi dalam menangani nota, bukti pembayaran tunai/transfer, serta penanganan barang retur dari pelanggan.",
      bulletPoints: [
        "Dilarang keras menyalahgunakan dana titipan toko atau uang jalan.",
        "Barang retur wajib dimasukkan ke dalam boks khusus retur berstiker.",
        "Setor seluruh berkas dan pembayaran ke kasir kantor di akhir shift."
      ],
      media: "image",
      mediaLabel: "Poster Kode Etik & Integritas Driver Trade",
      calloutText: "Pelanggaran administrasi keuangan berakibat sanksi tegas.",
      layout: "bullet-list"
    }
  ],

  mining: [
    {
      id: "mining-1",
      slideNumber: 1,
      title: "Induksi K3 & Keselamatan Kerja Tambang",
      body: "Area pertambangan memiliki risiko kerja tinggi. Setiap driver wajib memahami norma K3 Lingkungan Tambang dan lulus induksi keselamatan sebelum beroperasi.",
      bulletPoints: [
        "Wajib menggunakan Alat Pelindung Diri (APD) lengkap: Helm, Sepatu Safety, Rompi Reflektor.",
        "Mematuhi rambu zona kritis, daerah rawan longsor, dan persimpangan alat berat.",
        "Melakukan inspeksi harian (P2H) kendaraan sebelum dinyalakan."
      ],
      media: "image",
      mediaLabel: "Standar Kelengkapan APD Driver Tambang",
      calloutText: "Dilarang memasuki area operasional tanpa APD lengkap & Simper aktif.",
      layout: "split-media"
    },
    {
      id: "mining-2",
      slideNumber: 2,
      title: "Batas Kecepatan & Hak Utama Alat Berat",
      body: "Peraturan lalu lintas khusus jalur haulage pertambangan untuk menghindari tabrakan dengan unit dump truck raksasa dan excavator.",
      bulletPoints: [
        "Batas kecepatan maksimum di jalur hauling: 40 km/jam.",
        "Beri prioritas jalan (Right of Way) kepada alat berat dan armada muatan penuh.",
        "Selalu gunakan buggie whip (bendera tinggi) & radio komunikasi aktif."
      ],
      media: "video",
      mediaLabel: "Video Prosedur Mendahului & Jarak Aman di Jalur Hauling",
      calloutText: "Gunakan frekuensi Radio Channel 1 untuk koordinasi posisi armada.",
      layout: "standard"
    },
    {
      id: "mining-3",
      slideNumber: 3,
      title: "Prosedur Tanggap Darurat & Fatality Risk",
      body: "Penanganan situasi darurat seperti bahaya kelelahan (fatigue), rem blong pada jalan menurun, atau cuaca hujan ekstrem di tambang.",
      bulletPoints: [
        "Apabila mengantuk (fatigue), wajib berhenti di Rest Area khusus tambang.",
        "Gunakan tanggul penyelamat (safety berm) saat kondisi darurat rem kendala.",
        "Hentikan kendaraan dan matikan mesin apabila kondisi cuaca dinyatakan Code Red."
      ],
      media: "video",
      mediaLabel: "Video Prosedur Darurat & Penanganan Fatigue di Tambang",
      calloutText: "Keselamatan jiwa lebih berharga daripada target ritase operasional.",
      layout: "full-media"
    }
  ]
};

export const STATUS: Record<string, DriverStatus> = {
  BELUM: "Belum Mulai",
  PROSES: "Sedang Membaca",
  TTD: "Menunggu TTD",
  SELESAI: "Selesai",
};

export const STATUS_STYLE: Record<DriverStatus, { bg: string; fg: string; dot: string }> = {
  "Belum Mulai": { bg: "#EDEAE1", fg: "#6B6558", dot: "#A79F8C" },
  "Sedang Membaca": { bg: "#E4EAF0", fg: "#3E5C76", dot: "#3E5C76" },
  "Menunggu TTD": { bg: "#FBEBD2", fg: "#8A5B14", dot: "#E8A33D" },
  "Selesai": { bg: "#E2EEE6", fg: "#2F6F4E", dot: "#2F6F4E" },
};

export const INITIAL_REPORT: DriverReport[] = [
  { 
    id: 1, 
    name: "Sutrisno Wibowo", 
    nik: "3271041508880001",
    type: "Driver Mining", 
    typeId: "mining",
    oplead: "Andi Prasetyo", 
    joined: "05 Agu 2026", 
    status: "Selesai",
    noSim: "8512938471029",
    telp: "0812-3456-7890",
    tglLahir: "15/08/1988",
    alamat: "Jl. Poros Tambang No. 42, Kutai Kartanegara",
    cabang: "Site Balikpapan Tambang",
    signedAt: "05 Agu 2026, 14:22 WIB"
  },
  { 
    id: 2, 
    name: "Yusuf Maulana", 
    nik: "3174021203920004",
    type: "Driver Passenger", 
    typeId: "passenger",
    oplead: "Andi Prasetyo", 
    joined: "06 Agu 2026", 
    status: "Menunggu TTD",
    noSim: "8519283746152",
    telp: "0813-9876-5432",
    tglLahir: "12/03/1992",
    alamat: "Jl. Raya Pasar Minggu No. 18, Jakarta Selatan",
    cabang: "Head Office Jakarta"
  },
  { 
    id: 3, 
    name: "Dedi Kurniawan", 
    nik: "3578010405900003",
    type: "Driver Trade Assistant", 
    typeId: "trade",
    oplead: "Rina Hartati", 
    joined: "06 Agu 2026", 
    status: "Sedang Membaca",
    noSim: "8519203948571",
    telp: "0815-6677-8899",
    tglLahir: "04/05/1990",
    alamat: "Jl. Rungkut Industri III No. 8, Surabaya",
    cabang: "Cabang Surabaya"
  },
  { 
    id: 4, 
    name: "Agus Salim", 
    nik: "3273051010940002",
    type: "Driver Passenger", 
    typeId: "passenger",
    oplead: "Rina Hartati", 
    joined: "07 Agu 2026", 
    status: "Belum Mulai",
    cabang: "Cabang Bandung"
  },
  { 
    id: 5, 
    name: "Bambang Setiadi", 
    nik: "6471012011860005",
    type: "Driver Mining", 
    typeId: "mining",
    oplead: "Andi Prasetyo", 
    joined: "07 Agu 2026", 
    status: "Selesai",
    noSim: "8510293847561",
    telp: "0821-1122-3344",
    tglLahir: "20/11/1986",
    alamat: "Jl. Mulawarman No. 105, Samarinda",
    cabang: "Site Sangatta Tambang",
    signedAt: "07 Agu 2026, 11:05 WIB"
  },
  { 
    id: 6, 
    name: "Fajar Ramadhan", 
    nik: "3374032506950001",
    type: "Driver Trade Assistant", 
    typeId: "trade",
    oplead: "Rina Hartati", 
    joined: "08 Agu 2026", 
    status: "Selesai",
    noSim: "8517788990011",
    telp: "0856-4455-6677",
    tglLahir: "25/06/1995",
    alamat: "Jl. Pemuda No. 88, Semarang",
    cabang: "Cabang Semarang",
    signedAt: "08 Agu 2026, 09:30 WIB"
  },
  { 
    id: 7, 
    name: "Hendra Gunawan", 
    nik: "3175081402930007",
    type: "Driver Passenger", 
    typeId: "passenger",
    oplead: "Andi Prasetyo", 
    joined: "09 Agu 2026", 
    status: "Sedang Membaca",
    cabang: "Head Office Jakarta"
  },
  { 
    id: 8, 
    name: "Iwan Setiawan", 
    nik: "6402030101910008",
    type: "Driver Mining", 
    typeId: "mining",
    oplead: "Rina Hartati", 
    joined: "10 Agu 2026", 
    status: "Belum Mulai",
    cabang: "Site Balikpapan Tambang"
  },
];

export const INITIAL_OPLEAD_USERS: OpLeadUser[] = [
  {
    id: "op-1",
    name: "Andi Prasetyo",
    username: "andi.prasetyo",
    password: "OpLead#2026!Andi",
    cabang: "Head Office Jakarta & Site Balikpapan",
    status: "Aktif",
    createdAt: "01 Agu 2026"
  },
  {
    id: "op-2",
    name: "Rina Hartati",
    username: "rina.hartati",
    password: "OpLead#2026!Rina",
    cabang: "Cabang Surabaya & Semarang",
    status: "Aktif",
    createdAt: "03 Agu 2026"
  },
  {
    id: "op-3",
    name: "Bambang Sugianto",
    username: "bambang.sugianto",
    password: "OpLead#2026!Bambang",
    cabang: "Cabang Bandung & Medan",
    status: "Aktif",
    createdAt: "05 Agu 2026"
  }
];

