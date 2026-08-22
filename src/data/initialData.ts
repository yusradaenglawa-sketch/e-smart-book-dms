import { ASSA_VISUALS } from './materialVisuals';

export const INITIAL_MATERIAL_MODULES = [
  {
    id: "mod-passenger-01",
    title: "Buku Panduan Pengemudi ASSA (Passenger - SMART DRIVER)",
    description: "Buku Panduan Pengemudi PT Duta Mitra Solusindo (ASSA Rent) mencakup BAB I Standarisasi Penampilan, BAB II Pre-Drive Check BALOK, BAB III Sikap Saat Melayani, BAB IV Setelah Melayani, BAB V Standarisasi Penjemputan di Bandara, BAB VI Defensive Driving (3-Second Rule, Mendahului, Tanjakan, Turunan, Parkir), BAB VII Disiplin UULAJ No. 22/2009 & Rambu/Marka, dan BAB VIII Kelengkapan Dokumen (WSF, BASTK, Kartu Service).",
    driverTypes: ["passenger"],
    externalLinkUrl: "https://esmartbook.company.id/sop-passenger.pdf",
    externalLinkLabel: "Unduh Dokumen Buku Panduan Pengemudi ASSA Passenger PDF",
    updatedBy: "Admin Head Office",
    pages: [
      {
        pageNumber: 1,
        title: "BAB I - Standarisasi Penampilan Pengemudi ASSA Rent",
        body: "Dalam materi ini menampilkan standar penampilan pengemudi ASSA. Tujuan materi ini adalah agar pengemudi mengetahui standar penampilan pengemudi ASSA Rent:",
        bulletPoints: [
          "1. Postur Tubuh Proporsional: Tinggi badan tidak terlalu tinggi atau pendek, serta berat badan tidak terlalu gemuk atau kurus.",
          "2. Rambut Rapi: Rambut depan tidak menutupi kening atau wajah, tidak menyentuh daun telinga, rambut belakang tidak melebihi kerah baju, dan tidak bertopi.",
          "3. Pakaian Seragam Bersih & Rapi: Pakaian seragam disetrika rapi dan tidak kusut, memakai aksesoris secukupnya (jam tangan & cincin), serta sepatu hitam bersih dan rapi."
        ],
        mediaType: "image",
        mediaLabel: "Standarisasi Penampilan Pengemudi ASSA Rent (Postur, Rambut, Seragam & Sepatu)",
        mediaUrl: ASSA_VISUALS.passengerBab1Penampilan,
        calloutText: "Standar ASSA: Penampilan rapi, bersih, dan wangi mencerminkan mutu pengemudi profesional ASSA Rent."
      },
      {
        pageNumber: 2,
        title: "BAB II - Sebelum Melayani (Pre-Drive Check Metode BALOK)",
        body: "Lakukan pengecekan kendaraan sebelum melakukan perjalanan (Pre Drive Check) dengan menggunakan metode BALOK dan perawatan 5 menit:",
        bulletPoints: [
          "B (Kondisi Body & Ban): Memeriksa bodi kendaraan apakah dalam keadaan baik, memeriksa kondisi tapak dan dinding ban, serta memeriksa tekanan angin pada ban depan, belakang, dan ban serep.",
          "A (Pemeriksaan Kondisi Air): Memastikan air radiator dalam keadaan cukup dan memastikan air wiper terisi sesuai batas standar.",
          "L (Pemeriksaan Listrik): Memeriksa kondisi lampu-lampu kendaraan dalam keadaan menyala dengan baik, serta memeriksa kutub positif dan negatif aki/baterai dalam kondisi baik.",
          "O (Pemeriksaan Oli): Melakukan pengecekan pada level oli mesin, memeriksa oli power steering, dan memastikan oli rem dalam keadaan cukup.",
          "K (Kelengkapan & Kertas): Memeriksa kelengkapan surat kendaraan (STNK) dan SIM, memeriksa kelengkapan kunci dan dongkrak serta segitiga pengaman, dan ketersediaan kotak P3K."
        ],
        mediaType: "image",
        mediaLabel: "Infografis 5 Langkah Pre-Drive Check Metode BALOK Kendaraan Penumpang ASSA",
        mediaUrl: ASSA_VISUALS.passengerBab2PreDriveBalok,
        calloutText: "SOP Wajib: Lakukan pemeriksaan BALOK selama 5 menit setiap pagi sebelum unit melayani penumpang."
      },
      {
        pageNumber: 3,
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
        mediaType: "image",
        mediaLabel: "Sikap & Perilaku Pengemudi ASSA Saat Melayani Pelanggan",
        mediaUrl: ASSA_VISUALS.passengerBab3SaatMelayani,
        calloutText: "Integritas: Dilarang membocorkan rahasia percakapan atau dokumen pelanggan yang Anda dengar/lihat di dalam mobil."
      },
      {
        pageNumber: 4,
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
        mediaType: "image",
        mediaLabel: "Standarisasi Setelah Melayani & Penjemputan Tamu di Bandara (Paging Board ASSA)",
        mediaUrl: ASSA_VISUALS.passengerBab4Dan5Airport,
        calloutText: "Prosedur Bandara: Gunakan papan nama resmi ASSA, sambut tamu dengan ramah, dan ambil mobil di parkir agar tamu tidak menunggu lama di pick-up zone."
      },
      {
        pageNumber: 5,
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
        mediaType: "image",
        mediaLabel: "Defensive Driving: Formula SEE-EVALUATE-EXECUTE & Simulasi 3-Second Rule",
        mediaUrl: ASSA_VISUALS.passengerBab6DefensiveDriving,
        calloutText: "Fakta Keselamatan: Lengah 1 detik saat kecepatan 40 km/jam sama dengan menempuh jarak 11 meter tanpa kesadaran!"
      },
      {
        pageNumber: 6,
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
        mediaType: "image",
        mediaLabel: "Tips Mendahului, Standar Jarak Parkir, Larangan Tidur AC & Blindspot",
        mediaUrl: ASSA_VISUALS.passengerBab6MendahuluiDanParkir,
        calloutText: "Peringatan Nyawa: Dilarang tidur dengan mesin dan AC menyala saat menunggu di dalam mobil!"
      },
      {
        pageNumber: 7,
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
        mediaType: "image",
        mediaLabel: "Rambu Lalu Lintas KM 17/1991, Marka Jalan, Isyarat Polisi & 7 Prioritas Kendaraan",
        mediaUrl: ASSA_VISUALS.passengerBab7UulajRambu,
        calloutText: "Kepatuhan Hukum: Pahami makna 4 kategori rambu jalan dan selalu berikan jalan bagi 7 kendaraan prioritas."
      },
      {
        pageNumber: 8,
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
        mediaType: "image",
        mediaLabel: "Formulir Resmi ASSA: WSF, BASTK, Kartu Service Kuning & Surat Pernyataan",
        mediaUrl: ASSA_VISUALS.passengerBab8Dokumen,
        calloutText: "SOP Administrasi: Kirimkan form WSF yang sudah ditandatangani user ke Codriver sebelum tanggal 5 setiap bulan!"
      }
    ]
  },
  {
    id: "mod-trade-01",
    title: "Buku Panduan Pelayanan Trade Assistant (SMART DRIVER)",
    description: "Modul resmi pelatihan e-Smart Book Trade Assistant (PT Duta Mitra Solusindo - ASSA Driver Services) mencakup Visi Misi, Panca Dharma, Standar SMART Driver, Pre-Drive Check BALOK, Job Desc TA REE/WEE, Pencegahan Fraud, Defensive Driving 3-Second Rule, Disiplin UULAJ No. 22/2009, dan Pengisian WSF & BASTK.",
    driverTypes: ["trade"],
    externalLinkUrl: "https://esmartbook.company.id/sop-trade.pdf",
    externalLinkLabel: "Unduh Dokumen Panduan Trade Assistant PDF",
    updatedBy: "Admin Head Office",
    pages: [
      {
        pageNumber: 1,
        title: "Pendahuluan, Visi Misi & Panca Dharma ASSA Driver",
        body: "PT Duta Mitra Solusindo (ASSA Driver Services) berkomitmen memberikan pelayanan terbaik dalam penyediaan, pelatihan, dan rekrutmen pengemudi. Melalui program Paket Pelatihan Pengemudi SMART DRIVER, pengemudi dibekali standar pelayanan tertinggi demi kepuasan pelanggan.",
        bulletPoints: [
          "Visi: Menjadi penyedia jasa Alih Daya dengan kualitas terbaik yang terpercaya di Indonesia.",
          "Misi: Memberikan jasa & pelayanan terbaik untuk mencapai standar tertinggi kepuasan pelanggan.",
          "Panca Dharma 1 & 2: Menghadirkan diri secara utuh di tempat kerja serta terus belajar & berlatih mengembangkan kemampuan diri.",
          "Panca Dharma 3, 4, 5: Bekerja sungguh-sungguh dengan mengutamakan keselamatan, menjunjung tinggi kejujuran, serta mewujudkan kejayaan perusahaan bersama."
        ],
        mediaType: "image",
        mediaLabel: "Infografis Resmi Visi Misi & 5 Komitmen Panca Dharma ASSA",
        mediaUrl: ASSA_VISUALS.visiMisiPancaDharma,
        calloutText: "Setiap pengemudi ASSA wajib mematuhi dan mengamalkan nilai-nilai Panca Dharma dalam bertugas."
      },
      {
        pageNumber: 2,
        title: "Standar Pengemudi ASSA - SMART Driver",
        body: "Sebagai Driver Trade Assistant profesional, Anda dituntut memiliki kualifikasi lima pilar utama SMART Driver:",
        bulletPoints: [
          "Sehat: Jasmani (penglihatan baik, kebersihan badan terjaga) & Rohani (tidak emosional, selalu berpikir positif).",
          "Melayani: Menerapkan Senyum, Salam, Sapa; Berkomunikasi sopan; Mengenal wilayah & jalan protokol; Berorientasi pada kepuasan pelanggan.",
          "Ahli: Menguasai Pre-drive check, posisi duduk & spion; Menerapkan teknik defensive driving; Taat peraturan lalu lintas.",
          "Rapi: Berpenampilan menarik & berseragam bersih; Merawat kebersihan kendaraan; Administrasi & absensi tertib.",
          "Terpercaya: Disiplin, inisiatif, jujur, sigap, amanah, serta bertanggung jawab menjaga kerahasiaan dan barang muatan pelanggan."
        ],
        mediaType: "image",
        mediaLabel: "5 Pilar Standar Pelayanan Mutu S M A R T Driver ASSA",
        mediaUrl: ASSA_VISUALS.smartDriverValues,
        calloutText: "SMART Driver adalah standar mutu tertinggi pelayanan pengemudi ASSA."
      },
      {
        pageNumber: 3,
        title: "Bab I - Standarisasi Penampilan Pengemudi ASSA Rent",
        body: "Penampilan fisik yang rapi dan bersih mencerminkan profesionalisme perusahaan di mata pelanggan dan outlet mitra.",
        bulletPoints: [
          "Postur Tubuh Proporsional: Tinggi dan berat badan seimbang untuk mendukung aktivitas fisik muat bongkar barang.",
          "Rambut Rapi: Rambut depan tidak menutupi kening/wajah, tidak menyentuh daun telinga, rambut belakang tidak melebihi kerah baju, dan tidak menggunakan topi.",
          "Pakaian Seragam Bersih & Rapi: Seragam disetrika rapi, ID Card resmi terpasang, memakai jam tangan & cincin secukupnya, serta sepatu hitam bersih dan rapi."
        ],
        mediaType: "image",
        mediaLabel: "Standarisasi Penampilan Pengemudi ASSA: Standar (Benar) vs Tidak Standar (Dilarang)",
        mediaUrl: ASSA_VISUALS.standarPenampilan,
        calloutText: "Gunakan seragam resmi yang bersih dan kemeja rapi dimasukkan ke dalam celana."
      },
      {
        pageNumber: 4,
        title: "Bab II - Pengecekan Kendaraan Sebelum Berangkat (Metode BALOK)",
        body: "Lakukan pengecekan mandiri kendaraan sebelum melakukan perjalanan (Pre-Drive Check 5 Menit) dengan metode BALOK:",
        bulletPoints: [
          "B = Ban & Body Kendaraan: Periksa bodi kendaraan, kondisi tapak & dinding ban, serta tekanan angin ban depan, belakang, dan ban serep.",
          "A = Air: Memastikan air radiator dalam keadaan cukup dan air wiper terisi sesuai batas standar.",
          "L = Listrik: Memeriksa seluruh lampu (depan, rem, sein, hazard) menyala baik serta kutub aki positif/negatif bersih dan kencang.",
          "O = Oli: Memeriksa level oli mesin, oli power steering, dan oli rem pada batas aman dipstick.",
          "K = Kelengkapan & Kertas: Memeriksa STNK aktif, SIM resmi, dongkrak, kunci roda, segitiga pengaman, kotak P3K, dan APAR (Alat Pemadam Api Ringan)."
        ],
        mediaType: "image",
        mediaLabel: "Panduan Langkah Pengecekan Pre-Drive Check Metode BALOK",
        mediaUrl: ASSA_VISUALS.metodeBalok,
        calloutText: "Penting: Dilarang mengoperasikan armada jika ditemukan kendala kritis pada sistem rem, kemudi, atau ban."
      },
      {
        pageNumber: 5,
        title: "Bab III - Job Description Trade Assistant (TA REE & TA WEE)",
        body: "Tugas dan tanggung jawab operasional Driver Trade Assistant (TA REE Blind Van & TA WEE L300/Truk 4-6 Roda):",
        bulletPoints: [
          "Hubungan Dengan Kendaraan: Menjaga kebersihan mobil, memastikan kelayakan jalan, memastikan masa berlaku KIR dan STNK aktif, serta merawat Tool Kit.",
          "Hubungan Dengan In Call Mission (Salesman Activity): Membantu mempersiapkan & memuat barang di pagi hari dari logistik ke kendaraan.",
          "Mengantar Salesman: Mengunjungi setiap outlet/wholesaler sesuai rute harian, mengantarkan barang pesanan, dan menjaga keamanan armada & muatan.",
          "Tugas Pendamping Salesman: Membantu display produk, memisahkan produk jual vs kadaluarsa, membantu pemasangan POSM, serta merekap nota BBM, tol, dan parkir."
        ],
        mediaType: "image",
        mediaLabel: "Job Description Rinci TA REE (Blind Van) & TA WEE (L300 / Truk)",
        mediaUrl: ASSA_VISUALS.jobDescTa,
        calloutText: "Selalu utamakan keselamatan berkendara untuk mencegah kecelakaan di jalur distribusi."
      },
      {
        pageNumber: 6,
        title: "Prosedur Emergency Call & Pencegahan Fraud (Kecurangan)",
        body: "Panduan penanganan kondisi darurat di jalan serta komitmen menjaga integritas fisik barang dan keuangan perusahaan.",
        bulletPoints: [
          "Emergency Call: Jika terjadi Kecelakaan, Pencurian, atau Unit Trouble, hubungi Kordinator Driver ASSA, Solution Center ASSA (1500-369), atau Incident Call Center HMS (0878-5140-1333).",
          "Pre-Journey: Memastikan barang muatan sesuai dengan BPPB awal. DILARANG menerima BPPB tanpa pemeriksaan fisik.",
          "On-Journey: Memeriksa & mengirim barang sesuai pesanan, memeriksa & menghitung uang hasil penjualan, serta meminimalisir selisih uang dengan stock opname berkala.",
          "Post-Journey: Memeriksa kembali BPPB akhir sebelum pengembalian ke logistik, pastikan LPU sesuai tanpa selisih, dan selesaikan cash advance/LPU secara rapi."
        ],
        mediaType: "image",
        mediaLabel: "Diagram Emergency Call 24 Jam & SOP Pencegahan Fraud BPPB/LPU",
        mediaUrl: ASSA_VISUALS.emergencyAndFraud,
        calloutText: "Jaga integritas: Pastikan tidak ada selisih uang atau barang antara BPPB awal dan LPU akhir."
      },
      {
        pageNumber: 7,
        title: "Bab IV & V - Operasional Sore & Defensive Driving (3-Second Rule)",
        body: "Prosedur penyelesaian tugas sore hari dan panduan teknik mengemudi defensif (Defensive Driving) demi keselamatan bersama.",
        bulletPoints: [
          "Operasional Sore di Kantor: Mengembalikan barang sisa dan POSM ke logistik sesuai BPPB, lalu memarkirkan kendaraan pada posisi yang ditentukan di pool.",
          "Definisi Defensive Driving: Perilaku mengemudi yang mampu mengidentifikasi, mengantisipasi, dan menghindari potensi bahaya agar selamat sampai tujuan.",
          "Formula Pencegahan Kecelakaan: SEE (melihat potensi bahaya), EVALUATE (berpikir cara mencegah), EXECUTE (bertindak tepat pada waktunya).",
          "Aturan Jarak Iring 3 Detik (Three Second Rule): Ucapkan 'Seribu dan satu, seribu dan dua, seribu dan tiga' saat kendaraan depan melewati objek statis. Gunakan aturan 5 detik pada cuaca hujan/gelap atau armada berat."
        ],
        mediaType: "image",
        mediaLabel: "Simulasi Visual Defensive Driving & Aturan Jarak Iring 3 Detik (Three Second Rule)",
        mediaUrl: ASSA_VISUALS.threeSecondRule,
        calloutText: "Lengah 1 detik pada kecepatan 40 km/jam sama dengan meluncur 11 meter tanpa kesadaran."
      },
      {
        pageNumber: 8,
        title: "Bab V & VI - Pengoperasian Medan Tanjakan/Turunan & Disiplin UULAJ",
        body: "Tata cara pengoperasian kendaraan bermuatan di jalan menanjak/menurun serta patuh pada UU Lalu Lintas No. 22 Tahun 2009.",
        bulletPoints: [
          "Tips Tanjakan & Turunan: Gunakan gigi perseneling sesuai kondisi medan, pindahkan gigi secara halus, hindari engine knocking. DILARANG menetralkan gigi di jalan menurun!",
          "Tips Mundur & Blindspot: Hindari mundur kecuali sangat perlu. Periksa spion setiap 5-10 detik untuk meminimalisir blindspot di sekeliling armada.",
          "Urutan Kendaraan Yang Harus Didahulukan (UULAJ): 1) Pemadam kebakaran bertugas, 2) Ambulans membawa pasien, 3) Kendaraan pertolongan kecelakaan, 4) Kendaraan Kepala/Tamu Negara, 5) Iring-iringan jenazah, 6) Konvoi/pawai cacat, 7) Angkutan khusus.",
          "Pahami Rambu Lalu Lintas: Rambu Peringatan (Kuning), Larangan (Merah), Perintah Wajib (Biru), dan Petunjuk (Hijau/Cokelat)."
        ],
        mediaType: "image",
        mediaLabel: "Tabel Rambu Peringatan, Larangan, Perintah, & Petunjuk Menurut UU No. 22/2009",
        mediaUrl: ASSA_VISUALS.rambuLaluLintas,
        calloutText: "Disiplin berlalu lintas menjamin terwujudnya lalu lintas yang lancar, aman, dan nyaman."
      },
      {
        pageNumber: 9,
        title: "Bab VII - Pengelolaan Dokumen Operasional (WSF, SPL, BASTK)",
        body: "Prosedur pengisian form administrasi tugas dan kesiapan penandatanganan Surat Pernyataan Digital.",
        bulletPoints: [
          "Working Schedule Form (WSF) & SPL: Mengisi jam kerja, lokasi tugas, meminta tanda tangan pelanggan, dan mengirimkan ke Co-driver/Admin cabang sebelum tanggal 5 setiap bulan.",
          "BASTK & Kartu Service: Mengisi Berita Acara Serah Terima Kendaraan saat serah terima unit serta memantau jadwal service berkala pada Kartu Control Service.",
          "Pelaporan Insiden: Melaporkan setiap keluhan mesin ke petugas bengkel dan melaporkan insiden/kecelakaan ke Kordinator Driver maksimal 1x24 jam.",
          "Konfirmasi Pembacaan Materi: Setelah memahami seluruh materi di atas, silakan klik tombol Lanjut ke Surat Pernyataan Digital untuk membubuhkan Tanda Tangan resmi."
        ],
        mediaType: "image",
        mediaLabel: "Contoh Dokumen Formulir WSF, SPL Lembur, BASTK, dan Kartu Service Kuning ASSA",
        mediaUrl: ASSA_VISUALS.dokumenOperasional,
        calloutText: "Semua form wajib diisi lengkap, ditandatangani user, dan dilaporkan tepat waktu."
      }
    ]
  },
  {
    id: "mod-mining-01",
    title: "K3LH & Safety Operational Driver Mining",
    description: "Modul standar K3LH, APD wajib tambang, radio komunikasi, fatigue management, dan lisensi KIMPER di site operasional.",
    driverTypes: ["mining"],
    externalLinkUrl: "https://esmartbook.company.id/sop-mining.pdf",
    externalLinkLabel: "Unduh Dokumen K3LH Tambang PDF",
    updatedBy: "Admin Head Office",
    pages: [
      {
        pageNumber: 1,
        title: "Induksi K3LH & APD Wajib Site Tambang",
        body: "Area operasional pertambangan memiliki risiko tinggi. Seluruh pengemudi wajib mematuhi standar keselamatan kerja dan mengenakan Alat Pelindung Diri (APD) lengkap.",
        bulletPoints: [
          "Wajib mengenakan Helm Safety, Rompi Reflektif, dan Sepatu Safety CCT.",
          "Memastikan radio komunikasi dua arah (VHF/UHF) berfungsi baik.",
          "Memiliki KIMPER (Kartu Izin Mengemudi Perusahaan) aktif yang sesuai jenis unit."
        ],
        mediaType: "image",
        mediaLabel: "Standar Kelengkapan APD & Akses Parkir Area Tambang",
        mediaUrl: ASSA_VISUALS.coverAndProfile,
        calloutText: "Zero Tolerance: Dilarang memasuki pit tambang tanpa APD lengkap & izin radio aktif."
      },
      {
        pageNumber: 2,
        title: "Disiplin Jalur Hauling & Right of Way Alat Berat",
        body: "Tata cara jarak aman berkendara di jalan angkut tambang (haul road), batas kecepatan, serta penanganan kelelahan (fatigue).",
        bulletPoints: [
          "Dahulukan selalu unit Haul Truck raksasa / alat berat.",
          "Jaga jarak aman minimal 50 meter antar kendaraan di jalan angkut.",
          "Wajib melapor ke tempat istirahat jika merasa ngantuk/lelah (fatigue test)."
        ],
        mediaType: "image",
        mediaLabel: "Edukasi Fatigue Management & Jarak Aman Jalur Hauling Tambang",
        mediaUrl: ASSA_VISUALS.threeSecondRule,
        calloutText: "Kecepatan maksimal di jalan angkut utama adalah 40 km/jam."
      }
    ]
  }
];

export const INITIAL_SUBMISSIONS = [
  {
    refCode: "ESB-PAS-8812",
    driverName: "Budi Santoso",
    nikKtp: "3174012903880001",
    noHp: "081298765432",
    driverType: "passenger",
    cabangHub: "Jakarta HO",
    tanggalLahir: "1988-03-29",
    alamatLengkap: "Jl. Tebet Raya No. 42, Jakarta Selatan",
    jabatan: "Driver Passenger",
    kotaPenempatan: "Jakarta",
    operationLeadName: "Andi Prasetyo",
    progressPercent: 100,
    currentPageIndex: 4,
    totalPages: 4,
    isCompleted: true,
    isSigned: true,
    signedAt: "10 Agt 2026, 14:30 WIB",
    signatureUrl: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='100'><path d='M20 50 Q 80 10 120 50 T 180 50' stroke='black' stroke-width='2' fill='none'/></svg>",
    startedAt: "2026-08-10T14:00:00Z",
    completedAt: "2026-08-10T14:30:00Z",
    readingDurationMinutes: 30,
    suratPernyataanData: {
      pernyataan1: true,
      pernyataan2: true,
      pernyataan3: true
    }
  },
  {
    refCode: "ESB-TRD-4419",
    driverName: "Rian Hidayat",
    nikKtp: "3275021508920003",
    noHp: "085611223344",
    driverType: "trade",
    cabangHub: "Surabaya Hub",
    tanggalLahir: "1992-08-15",
    alamatLengkap: "Jl. Rungkut Industri III No. 12, Surabaya",
    jabatan: "Driver Trade Assistant",
    kotaPenempatan: "Surabaya",
    operationLeadName: "Dedi Supriadi",
    progressPercent: 50,
    currentPageIndex: 1,
    totalPages: 2,
    isCompleted: false,
    isSigned: false,
    startedAt: "2026-08-11T09:15:00Z",
    readingDurationMinutes: 12
  }
];

export const INITIAL_LINKS = [
  {
    token: "OL-JKT-8821",
    operationLeadName: "Andi Prasetyo",
    cabangHub: "Jakarta HO",
    driverType: "passenger",
    selectedModuleIds: ["mod-passenger-01"],
    selectedModuleTitles: ["SOP & Etika Driver Passenger"],
    targetDriverName: "Budi Santoso",
    targetDriverHp: "081298765432",
    createdAt: "2026-08-10T13:45:00Z",
    status: "Active",
    submissionCount: 1
  },
  {
    token: "OL-SBY-3391",
    operationLeadName: "Dedi Supriadi",
    cabangHub: "Surabaya Hub",
    driverType: "trade",
    selectedModuleIds: ["mod-trade-01"],
    selectedModuleTitles: ["Buku Panduan Pelayanan Trade Assistant (SMART DRIVER)"],
    targetDriverName: "Rian Hidayat",
    targetDriverHp: "085611223344",
    createdAt: "2026-08-11T09:00:00Z",
    status: "Active",
    submissionCount: 1
  }
];
