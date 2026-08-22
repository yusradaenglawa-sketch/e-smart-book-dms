import { DriverTypeOption, MaterialSlide, DriverTypeId, CategoryMaterialsMap, DriverReport, DriverStatus, OpLeadUser } from '../types';
import { ASSA_VISUALS } from './materialVisuals';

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
      title: "BAB I - Standarisasi Penampilan Pengemudi ASSA Rent",
      body: "Dalam materi ini menampilkan standar penampilan pengemudi ASSA. Tujuan materi ini adalah agar pengemudi mengetahui standar penampilan pengemudi ASSA Rent:",
      bulletPoints: [
        "1. Postur Tubuh Proporsional: Tinggi badan tidak terlalu tinggi atau pendek, serta berat badan tidak terlalu gemuk atau kurus.",
        "2. Rambut Rapi: Rambut depan tidak menutupi kening atau wajah, tidak menyentuh daun telinga, rambut belakang tidak melebihi kerah baju, dan tidak bertopi.",
        "3. Pakaian Seragam Bersih & Rapi: Pakaian seragam disetrika rapi dan tidak kusut, memakai aksesoris secukupnya (jam tangan & cincin), serta sepatu hitam bersih dan rapi."
      ],
      media: "image",
      mediaLabel: "Standarisasi Penampilan Pengemudi ASSA Rent (Postur, Rambut, Seragam & Sepatu)",
      mediaUrl: ASSA_VISUALS.passengerBab1Penampilan,
      calloutText: "Standar ASSA: Penampilan rapi, bersih, dan wangi mencerminkan mutu pengemudi profesional ASSA Rent.",
      layout: "standard"
    },
    {
      id: "pass-2",
      slideNumber: 2,
      title: "BAB II - Sebelum Melayani (Pre-Drive Check Metode BALOK)",
      body: "Lakukan pengecekan kendaraan sebelum melakukan perjalanan (Pre Drive Check) dengan menggunakan metode BALOK dan perawatan 5 menit:",
      bulletPoints: [
        "B (Kondisi Body & Ban): Memeriksa bodi kendaraan apakah dalam keadaan baik, memeriksa kondisi tapak dan dinding ban, serta memeriksa tekanan angin pada ban depan, belakang, dan ban serep.",
        "A (Pemeriksaan Kondisi Air): Memastikan air radiator dalam keadaan cukup dan memastikan air wiper terisi sesuai batas standar.",
        "L (Pemeriksaan Listrik): Memeriksa kondisi lampu-lampu kendaraan dalam keadaan menyala dengan baik, serta memeriksa kutub positif dan negatif aki/baterai dalam kondisi baik.",
        "O (Pemeriksaan Oli): Melakukan pengecekan pada level oli mesin, memeriksa oli power steering, dan memastikan oli rem dalam keadaan cukup.",
        "K (Kelengkapan & Kertas): Memeriksa kelengkapan surat kendaraan (STNK) dan SIM, memeriksa kelengkapan kunci dan dongkrak serta segitiga pengaman, dan ketersediaan kotak P3K."
      ],
      media: "image",
      mediaLabel: "Infografis 5 Langkah Pre-Drive Check Metode BALOK Kendaraan Penumpang ASSA",
      mediaUrl: ASSA_VISUALS.passengerBab2PreDriveBalok,
      calloutText: "SOP Wajib: Lakukan pemeriksaan BALOK selama 5 menit setiap pagi sebelum unit melayani penumpang.",
      layout: "standard"
    },
    {
      id: "pass-3",
      slideNumber: 3,
      title: "BAB III - Saat Melayani (Sikap & Perilaku Pengemudi)",
      body: "Dalam materi ini disampaikan sikap atau perilaku pengemudi saat melayani pelanggan / sedang bertugas, agar pelanggan merasa puas dan merasa nyaman atas pelayanan kita:",
      bulletPoints: [
        "1. Selalu memberi salam dan sapa serta berinisiatif untuk membantu pelanggan membawa barang dan membukakan pintu.",
        "2. Menanyakan tujuan serta memastikan rute jalan yang akan dilalui.",
        "3. Driver harus mengerti dan memahami wilayah dengan baik (memahami jalan, tempat-tempat penting, gedung pemerintahan, perkantoran, dan tempat-tempat hiburan).",
        "4. Mengerti dan berinisiatif terhadap kebutuhan pelanggan (mengecilkan volume radio pada saat customer menerima telepon, memastikan temperatur suhu AC sesuai kebutuhan pelanggan).",
        "5. Pengemudi memahami pentingnya menjaga kepercayaan pelanggan, dengan selalu menjaga rahasia pelanggan.",
        "6. Pengemudi memahami pentingnya menjaga kenyamanan pelanggan, dengan selalu tidak banyak bicara, mendengarkan dengan seksama, tidak menyela customer, dan menjawab pertanyaan pelanggan seperlunya.",
        "7. Pengemudi memahami pentingnya sikap proaktif selama melayani pelanggan, dalam berbagai situasi dan kondisi (inisiatif membantu walaupun tidak diminta)."
      ],
      media: "image",
      mediaLabel: "Sikap & Perilaku Pengemudi ASSA Saat Melayani Pelanggan",
      mediaUrl: ASSA_VISUALS.passengerBab3SaatMelayani,
      calloutText: "Integritas: Dilarang membocorkan rahasia percakapan atau dokumen pelanggan yang Anda dengar/lihat di dalam mobil.",
      layout: "standard"
    },
    {
      id: "pass-4",
      slideNumber: 4,
      title: "BAB IV & V - Setelah Melayani & Penjemputan di Bandara",
      body: "Panduan tata krama pengemudi setelah selesai melayani pelanggan serta standarisasi penjemputan resmi tamu/karyawan di Bandara (Airport Pickup):",
      bulletPoints: [
        "BAB IV (Setelah Melayani) - Poin 1: Menolak dengan sopan uang tip yang diberikan oleh pelanggan.",
        "BAB IV (Setelah Melayani) - Poin 2: Pengemudi selalu berinisiatif untuk turun dan membukakan pintu mobil serta membantu menurunkan barang bawaan.",
        "BAB IV (Setelah Melayani) - Poin 3: Berjabat tangan dan selalu mengucapkan “terima kasih” pada saat selesai melayani pelanggan.",
        "BAB V (Bandara) - Poin 1: Melakukan konfirmasi tentang jadwal kedatangan pelanggan, memastikan jadwal kedatangan pesawat sesuai dengan layar informasi, dan menunggu di area yang mudah dilihat pelanggan.",
        "BAB V (Bandara) - Poin 2: Membawa papan petunjuk nama pelanggan (Paging Board ASSA) ketika melakukan penjemputan di bandara.",
        "BAB V (Bandara) - Poin 3: Memperkenalkan diri, menawarkan bantuan serta membawakan barang-barang pelanggan, menyarankan pelanggan agar menunggu di satu tempat yang telah ditentukan, kemudian driver segera mengambil mobil di tempat parkir."
      ],
      media: "image",
      mediaLabel: "Standarisasi Setelah Melayani & Penjemputan Tamu di Bandara (Paging Board ASSA)",
      mediaUrl: ASSA_VISUALS.passengerBab4Dan5Airport,
      calloutText: "Prosedur Bandara: Gunakan papan nama resmi ASSA, sambut tamu dengan ramah, dan ambil mobil di parkir agar tamu tidak menunggu lama di pick-up zone.",
      layout: "standard"
    },
    {
      id: "pass-5",
      slideNumber: 5,
      title: "BAB VI - Defensive Driving & Formula SEE-EVALUATE-EXECUTE",
      body: "Defensive Driving adalah perilaku mengemudi yang mampu mengidentifikasi, mengantisipasi dan menghindari setiap potensi bahaya selama mengemudi, sehingga selamat sampai tujuan.",
      bulletPoints: [
        "Tujuan Defensive Driving: a) Agar tidak menjadi penyebab kecelakaan, b) Agar tidak terlibat dalam kecelakaan, c) Agar tidak menjadi pemicu terjadinya kecelakaan.",
        "4 Karakter Pengemudi: Aggressive Driving, Basic Driving, Safety Driving, dan Defensive Driving.",
        "4 Faktor Defensive Driving: Kewaspadaan, Keputusan, Keahlian, dan Pengetahuan.",
        "Persiapan Pengemudi: Kondisi Fisik prima, Kondisi Emosional stabil, serta Dokumen dan identitas diri lengkap.",
        "Pengetahuan Dasar: Pengaturan posisi duduk, kaca spion, pemakaian safety belt, pengaturan transmisi, teknik pengereman, pengetahuan tentang Blindspot, Blind area, dan C-pillar blindspot.",
        "Formula Pencegahan Bahaya: SEE (Melihat potensi bahaya), EVALUATE (Berpikir cara mencegahnya), EXECUTE (Bertindak tepat pada waktunya).",
        "Aturan Jarak Iring 3 Detik (Three Second Rule): Ucapkan 'Seribu dan satu, Seribu dan dua, Seribu dan tiga' saat kendaraan depan melewati benda statis (tiang listrik/pohon/rambu). Jika Anda tiba setelah selesai mengucapkan, jarak iring relatif aman.",
        "Kondisi Khusus: Apabila cahaya gelap, cuaca hujan, jalan licin atau ukuran kendaraan besar, tambahkan jarak iring menjadi Aturan 5 Detik atau Lebih."
      ],
      media: "image",
      mediaLabel: "Defensive Driving: Formula SEE-EVALUATE-EXECUTE & Simulasi 3-Second Rule",
      mediaUrl: ASSA_VISUALS.passengerBab6DefensiveDriving,
      calloutText: "Fakta Keselamatan: Lengah 1 detik saat kecepatan 40 km/jam sama dengan menempuh jarak 11 meter tanpa kesadaran!",
      layout: "standard"
    },
    {
      id: "pass-6",
      slideNumber: 6,
      title: "BAB VI (Lanjutan) - Tips Mendahului, Parkir, Tanjakan, Turunan & Blindspot",
      body: "Langkah-langkah teknis berkendara aman dalam berbagai manuver dan kondisi medan jalan:",
      bulletPoints: [
        "Tips Mendahului: Pastikan mampu & aman, atur jarak aman, cek arah depan & belakang/blindspot, beri isyarat sign kanan (+ klakson jika perlu), tambah kecepatan, setelah lewat beri isyarat sign kiri, pastikan jarak iring aman, matikan sign, dan kembali ke lajur semula secara halus.",
        "Tips Berhenti & Parkir: Perhatikan rambu larangan stop/parkir, cari tempat aman dan tidak mengganggu. Jarak parkir aman: Selebar daun pintu ditambah satu jengkal (parkir diagonal/vertikal), 3/4 panjang kendaraan (parkir paralel). Gunakan rem tangan.",
        "Larangan Saat Parkir: DILARANG TIDUR DAN MENYALAKAN AC saat menunggu di dalam kendaraan (bahaya fatal gas CO). DILARANG MEROKOK di dalam kendaraan.",
        "Tips di Tanjakan: Gunakan gigi sesuai tanjakan, pindah gigi cepat & halus, hindari engine knocking, dan waspada kendaraan berlawanan saat mencapai puncak.",
        "Tips di Turunan: Gunakan gigi sesuai turunan, JANGAN SEKALI-KALI GIGI NETRAL di turunan, waspada laju terlalu cepat, dan posisikan kaki siaga di pedal rem.",
        "Tips Mundur & Blindspot: Jangan mundur kecuali benar-benar perlu. Periksa kaca spion setiap 5-10 detik, tengok ke belakang bila perlu, atau minta pemandu di area ramai.",
        "Bahaya Mengantuk & Alkohol: Waspada tanda kantuk (susah fokus, sering kedip, kepala berat, menguap, melenceng jalur). Wajib istirahat. Dilarang konsumsi obat pemicu kantuk atau alkohol."
      ],
      media: "image",
      mediaLabel: "Tips Mendahului, Standar Jarak Parkir, Larangan Tidur AC & Blindspot",
      mediaUrl: ASSA_VISUALS.passengerBab6MendahuluiDanParkir,
      calloutText: "Peringatan Nyawa: Dilarang tidur dengan mesin dan AC menyala saat menunggu di dalam mobil!",
      layout: "standard"
    },
    {
      id: "pass-7",
      slideNumber: 7,
      title: "BAB VII - Disiplin & Etika Berlalu Lintas (UULAJ No. 22/2009)",
      body: "Disiplin berlalu lintas adalah kondisi sikap mental pengguna jalan yang selalu memperhatikan dan mengikuti aturan perundang-undangan (UULAJ No. 22/2009) demi menjamin kondisi lalu lintas yang lancar, aman, dan nyaman.",
      bulletPoints: [
        "Konsekuensi Tidak Disiplin: Terjadi kemacetan, ditilang polisi, dan terjadi kecelakaan lalu lintas.",
        "4 Macam Rambu (KM 17/1991): 1) Rambu Peringatan (Kuning) menyatakan bahaya/tempat berbahaya; 2) Rambu Larangan (Merah/Putih) menyatakan perbuatan yang dilarang; 3) Rambu Perintah (Biru) menyatakan perintah wajib dilakukan; 4) Rambu Petunjuk (Hijau/Cokelat/Biru/Putih) menyatakan jurusan, kota, tempat wisata, atau fasilitas.",
        "Marka Jalan: Marka Membujur (garis utuh tepi/tengah, garis putus-putus lajur), Marka Melintang (garis berhenti zebra cross), dan Marka Lambang.",
        "Isyarat Peluit Polisi: 1x tiupan panjang berarti BERHENTI; 2x tiupan pendek berarti JALAN.",
        "7 Urutan Kendaraan Wajib Didahulukan: 1. Mobil Damkar bertugas, 2. Ambulans bawa pasien, 3. Mobil pertolongan kecelakaan, 4. Kendaraan Kepala/Tamu Negara, 5. Iring-iringan jenazah, 6. Konvoi penyandang disabilitas, 7. Angkutan khusus.",
        "Hak Utama di Persimpangan: Pengemudi wajib memberikan hak utama kepada kendaraan yang datang dari sebelah kiri pada persilangan sebidang tanpa lampu APILL."
      ],
      media: "image",
      mediaLabel: "Rambu Lalu Lintas KM 17/1991, Marka Jalan, Isyarat Polisi & 7 Prioritas Kendaraan",
      mediaUrl: ASSA_VISUALS.passengerBab7UulajRambu,
      calloutText: "Kepatuhan Hukum: Pahami makna 4 kategori rambu jalan dan selalu berikan jalan bagi 7 kendaraan prioritas.",
      layout: "standard"
    },
    {
      id: "pass-8",
      slideNumber: 8,
      title: "BAB VIII - Form & Kelengkapan Dokumen Selama Bertugas",
      body: "Materi ini menyampaikan tugas pengemudi ASSA yang berhubungan dengan kelengkapan dokumen resmi dan laporan pertanggungjawaban operasional:",
      bulletPoints: [
        "1. Working Schedule Form (WSF): Mengisi form jadwal kerja harian, memastikan telah ditandatangani oleh pelanggan/user, dan mengirimkan ke Codriver masing-masing cabang setiap bulan sebelum tanggal 5 untuk dilakukan perhitungan.",
        "2. Berita Acara Serah Terima Kendaraan (BASTK): Mengisi form BASTK pada saat menerima unit kendaraan (cek fisik, kilometer, BBM, dan peralatan).",
        "3. Kartu Control Service Kendaraan: Menjaga dan merawat kendaraan dengan baik serta memperhatikan jadwal waktu service berkala pada kartu service gantung kuning ASSA.",
        "4. Pelaporan Bengkel: Melaporkan setiap keluhan kendaraan kepada petugas bengkel resmi ASSA.",
        "5. Pelaporan Kecelakaan: Melaporkan setiap terjadinya kendala atau kecelakaan kepada bagian kendaraan dan kepada Kordinator Driver maksimal 1x24 jam.",
        "6. Surat Pernyataan Pengemudi: Setelah membaca dan memahami keseluruhan isi Buku Panduan Pengemudi ASSA (BAB I s/d BAB VIII), pengemudi wajib menandatangani Surat Pernyataan resmi secara digital di halaman akhir aplikasi ini."
      ],
      media: "image",
      mediaLabel: "Formulir Resmi ASSA: WSF, BASTK, Kartu Service Kuning & Surat Pernyataan",
      mediaUrl: ASSA_VISUALS.passengerBab8Dokumen,
      calloutText: "SOP Administrasi: Kirimkan form WSF yang sudah ditandatangani user ke Codriver sebelum tanggal 5 setiap bulan!",
      layout: "standard"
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

