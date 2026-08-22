// Authentic SVG graphics matching the official PT DUTA MITRA SOLUSINDO (ASSA Driver Services) e-Smart Book manual

export const ASSA_VISUALS = {
  // 1. Cover & Corporate Identity (Page 1, 4, 5)
  coverAndProfile: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#141B26"/>
          <stop offset="100%" stop-color="#232E40"/>
        </linearGradient>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#FBBF24"/>
        </linearGradient>
        <linearGradient id="assaRed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E11D48"/>
          <stop offset="100%" stop-color="#BE123C"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#bgGrad)"/>
      <rect x="0" y="0" width="800" height="12" fill="url(#goldGrad)"/>
      
      <!-- ASSA Driver Services Header Banner -->
      <g transform="translate(40, 35)">
        <rect width="220" height="54" rx="10" fill="#ffffff" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.3))"/>
        <text x="20" y="36" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="900" fill="#1C2230" letter-spacing="-1">assa</text>
        <path d="M78 20 Q90 12 105 18 Q90 28 78 20" fill="#E8A33D"/>
        <text x="20" y="47" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#E8A33D" letter-spacing="1.5">DRIVER SERVICES</text>
        <text x="280" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#FBBF24" letter-spacing="1">PT DUTA MITRA SOLUSINDO</text>
        <text x="280" y="42" font-family="system-ui, sans-serif" font-size="10.5" fill="#94A3B8">Graha Kirana Lt. 3, Jl. Yos Sudarso Kav. 88 Sunter, Jakarta Utara</text>
      </g>

      <!-- Center Book Title Badge -->
      <g transform="translate(40, 115)">
        <rect width="720" height="140" rx="16" fill="#1E293B" stroke="#334155" stroke-width="2"/>
        <rect x="20" y="20" width="170" height="26" rx="6" fill="url(#goldGrad)"/>
        <text x="30" y="38" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#1E293B" letter-spacing="0.5">e-Smart Book MANUAL</text>
        <text x="20" y="80" font-family="system-ui, sans-serif" font-size="24" font-weight="800" fill="#FFFFFF">Buku Panduan Pelayanan Trade Assistant</text>
        <text x="20" y="112" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#FBBF24">SMART DRIVER: Sehat • Melayani • Ahli • Rapi • Terpercaya</text>
      </g>

      <!-- 2 Driver Figures & Blind Van Illustration Graphic -->
      <g transform="translate(50, 275)">
        <!-- Blind Van -->
        <rect x="360" y="30" width="310" height="90" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="3"/>
        <rect x="360" y="75" width="310" height="8" fill="#E2E8F0"/>
        <text x="440" y="65" font-family="system-ui, sans-serif" font-size="16" font-weight="900" fill="#1E293B">assa</text>
        <rect x="380" y="40" width="60" height="30" rx="4" fill="#38BDF8" opacity="0.85"/>
        <circle cx="430" cy="120" r="22" fill="#1E293B" stroke="#64748B" stroke-width="6"/>
        <circle cx="610" cy="120" r="22" fill="#1E293B" stroke="#64748B" stroke-width="6"/>
        
        <!-- Driver 1 (Uniform Standar) -->
        <g transform="translate(40, 0)">
          <circle cx="40" cy="25" r="16" fill="#FCD34D"/> <!-- Head -->
          <path d="M28 20 Q40 10 52 20" fill="#1E293B"/> <!-- Hair -->
          <rect x="20" y="44" width="40" height="52" rx="6" fill="#1E3A8A"/> <!-- Blue Polo -->
          <rect x="34" y="44" width="12" height="18" fill="#F59E0B"/> <!-- Collar / ID -->
          <rect x="24" y="96" width="14" height="44" fill="#1E293B"/> <!-- Pants -->
          <rect x="42" y="96" width="14" height="44" fill="#1E293B"/>
          <rect x="20" y="136" width="18" height="8" rx="3" fill="#000000"/> <!-- Black Shoes -->
          <rect x="42" y="136" width="18" height="8" rx="3" fill="#000000"/>
          <rect x="5" y="148" width="70" height="18" rx="4" fill="#10B981"/>
          <text x="14" y="161" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#FFFFFF">✓ STANDAR</text>
        </g>

        <!-- Driver 2 (Uniform Standar) -->
        <g transform="translate(150, 0)">
          <circle cx="40" cy="25" r="16" fill="#FCD34D"/>
          <path d="M28 20 Q40 10 52 20" fill="#1E293B"/>
          <rect x="20" y="44" width="40" height="52" rx="6" fill="#1E3A8A"/>
          <rect x="34" y="44" width="12" height="18" fill="#F59E0B"/>
          <rect x="24" y="96" width="14" height="44" fill="#1E293B"/>
          <rect x="42" y="96" width="14" height="44" fill="#1E293B"/>
          <rect x="20" y="136" width="18" height="8" rx="3" fill="#000000"/>
          <rect x="42" y="136" width="18" height="8" rx="3" fill="#000000"/>
          <rect x="5" y="148" width="70" height="18" rx="4" fill="#10B981"/>
          <text x="14" y="161" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#FFFFFF">✓ STANDAR</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 2. Visi Misi & Panca Dharma (Page 4 & 5)
  visiMisiPancaDharma: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#F8FAFC"/>
      <rect x="0" y="0" width="800" height="10" fill="#E8A33D"/>

      <!-- Header -->
      <g transform="translate(40, 25)">
        <text x="0" y="24" font-family="system-ui, sans-serif" font-size="22" font-weight="900" fill="#1E293B">PANCA DHARMA &amp; VISI MISI PERUSAHAAN</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748B">PT DUTA MITRA SOLUSINDO - ASSA DRIVER SERVICES</text>
      </g>

      <!-- Left Card: VISI & MISI -->
      <g transform="translate(40, 85)">
        <rect width="330" height="330" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
        <rect x="0" y="0" width="330" height="46" rx="14" fill="#1E293B"/>
        <rect x="0" y="32" width="330" height="14" fill="#1E293B"/>
        <text x="20" y="30" font-family="system-ui, sans-serif" font-size="14" font-weight="800" fill="#FBBF24">VISI &amp; MISI ASSA</text>

        <text x="20" y="75" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#E8A33D" letter-spacing="1">VISI KAMI:</text>
        <text x="20" y="98" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F172A">"Menjadi penyedia jasa Alih Daya</text>
        <text x="20" y="118" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F172A">dengan kualitas terbaik yang</text>
        <text x="20" y="138" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F172A">terpercaya di Indonesia."</text>

        <line x1="20" y1="160" x2="310" y2="160" stroke="#E2E8F0" stroke-width="1.5"/>

        <text x="20" y="185" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#E8A33D" letter-spacing="1">MISI KAMI:</text>
        <text x="20" y="210" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">• Memberikan jasa &amp; pelayanan terbaik</text>
        <text x="28" y="228" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">untuk mencapai standar tertinggi dalam</text>
        <text x="28" y="246" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">hal kepuasan pelanggan.</text>
        <text x="20" y="278" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">• Meningkatkan nilai bagi pemegang saham.</text>
      </g>

      <!-- Right Card: 5 KOMITMEN PANCA DHARMA -->
      <g transform="translate(390, 85)">
        <rect width="370" height="330" rx="14" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
        <rect x="0" y="0" width="370" height="46" rx="14" fill="#F59E0B"/>
        <rect x="0" y="32" width="370" height="14" fill="#F59E0B"/>
        <text x="20" y="30" font-family="system-ui, sans-serif" font-size="14" font-weight="800" fill="#1E293B">5 KOMITMEN PANCA DHARMA</text>

        <g transform="translate(18, 65)">
          <!-- 1 -->
          <circle cx="12" cy="14" r="10" fill="#1E293B"/>
          <text x="9" y="18" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#FFFFFF">1</text>
          <text x="30" y="14" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Menghadirkan diri seutuhnya</text>
          <text x="30" y="28" font-family="system-ui, sans-serif" font-size="10" fill="#64748B">di tempat kerja demi kepuasan pelanggan.</text>

          <!-- 2 -->
          <circle cx="12" cy="62" r="10" fill="#1E293B"/>
          <text x="9" y="66" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#FFFFFF">2</text>
          <text x="30" y="62" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Belajar dan berlatih</text>
          <text x="30" y="76" font-family="system-ui, sans-serif" font-size="10" fill="#64748B">mengembangkan kemampuan diri terus menerus.</text>

          <!-- 3 -->
          <circle cx="12" cy="110" r="10" fill="#1E293B"/>
          <text x="9" y="114" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#FFFFFF">3</text>
          <text x="30" y="110" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Bekerja sungguh-sungguh</text>
          <text x="30" y="124" font-family="system-ui, sans-serif" font-size="10" fill="#64748B">utamakan keselamatan &amp; berpikir positif.</text>

          <!-- 4 -->
          <circle cx="12" cy="158" r="10" fill="#1E293B"/>
          <text x="9" y="162" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#FFFFFF">4</text>
          <text x="30" y="158" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Menjunjung tinggi kejujuran</text>
          <text x="30" y="172" font-family="system-ui, sans-serif" font-size="10" fill="#64748B">dan mengemban tanggung jawab dengan amanah.</text>

          <!-- 5 -->
          <circle cx="12" cy="206" r="10" fill="#1E293B"/>
          <text x="9" y="210" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#FFFFFF">5</text>
          <text x="30" y="206" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Mendukung program perusahaan</text>
          <text x="30" y="220" font-family="system-ui, sans-serif" font-size="10" fill="#64748B">mewujudkan kejayaan dan kesejahteraan bersama.</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 3. SMART Driver Values (Page 6)
  smartDriverValues: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#1E293B"/>
      <rect x="0" y="0" width="800" height="8" fill="#F59E0B"/>

      <text x="40" y="48" font-family="system-ui, sans-serif" font-size="22" font-weight="900" fill="#FFFFFF">STANDAR PENGEMUDI ASSA : S M A R T Driver</text>
      <text x="40" y="72" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#94A3B8">5 Pilar Mutu Pelayanan Pengemudi Trade Assistant PT Duta Mitra Solusindo</text>

      <!-- 5 Columns for S M A R T -->
      <!-- S -->
      <g transform="translate(40, 100)">
        <rect width="130" height="300" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="130" height="40" rx="12" fill="#EF4444"/>
        <rect x="0" y="26" width="130" height="14" fill="#EF4444"/>
        <text x="15" y="26" font-family="system-ui, sans-serif" font-size="16" font-weight="900" fill="#FFFFFF">S - SEHAT</text>
        <text x="12" y="65" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#F87171">• Jasmani:</text>
        <text x="12" y="82" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">Penglihatan baik, jaga kebersihan badan.</text>
        <text x="12" y="120" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#F87171">• Rohani:</text>
        <text x="12" y="137" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">Tidak emosional &amp; selalu berpikir positif.</text>
      </g>

      <!-- M -->
      <g transform="translate(185, 100)">
        <rect width="130" height="300" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="130" height="40" rx="12" fill="#F59E0B"/>
        <rect x="0" y="26" width="130" height="14" fill="#F59E0B"/>
        <text x="12" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="900" fill="#1E293B">M - MELAYANI</text>
        <text x="12" y="65" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• 3S (Senyum, Salam, Sapa).</text>
        <text x="12" y="98" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Komunikasi sopan &amp; santun.</text>
        <text x="12" y="132" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Paham rute jalan protokol.</text>
        <text x="12" y="165" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Tanggap kebutuhan pelanggan.</text>
      </g>

      <!-- A -->
      <g transform="translate(330, 100)">
        <rect width="130" height="300" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="130" height="40" rx="12" fill="#3B82F6"/>
        <rect x="0" y="26" width="130" height="14" fill="#3B82F6"/>
        <text x="25" y="26" font-family="system-ui, sans-serif" font-size="16" font-weight="900" fill="#FFFFFF">A - AHLI</text>
        <text x="12" y="65" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Cek BALOK sebelum jalan.</text>
        <text x="12" y="98" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Mengemudi defensif &amp; aman.</text>
        <text x="12" y="132" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Disiplin UU Lalu Lintas No. 22/2009.</text>
        <text x="12" y="175" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Pakai sabuk pengaman.</text>
      </g>

      <!-- R -->
      <g transform="translate(475, 100)">
        <rect width="130" height="300" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="130" height="40" rx="12" fill="#10B981"/>
        <rect x="0" y="26" width="130" height="14" fill="#10B981"/>
        <text x="25" y="26" font-family="system-ui, sans-serif" font-size="16" font-weight="900" fill="#FFFFFF">R - RAPI</text>
        <text x="12" y="65" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Seragam bersih &amp; disetrika rapi.</text>
        <text x="12" y="105" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Rambut rapi, tidak bertopi.</text>
        <text x="12" y="145" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Armada bersih luar dalam.</text>
        <text x="12" y="185" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Administrasi &amp; WSF tertata rapi.</text>
      </g>

      <!-- T -->
      <g transform="translate(620, 100)">
        <rect width="140" height="300" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="140" height="40" rx="12" fill="#8B5CF6"/>
        <rect x="0" y="26" width="140" height="14" fill="#8B5CF6"/>
        <text x="10" y="26" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#FFFFFF">T - TERPERCAYA</text>
        <text x="12" y="65" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Jujur &amp; berintegritas tinggi.</text>
        <text x="12" y="105" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Disiplin waktu &amp; sigap tugas.</text>
        <text x="12" y="145" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Jaga rahasia &amp; barang muatan.</text>
        <text x="12" y="185" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Bebas fraud uang / BPPB.</text>
      </g>
    </svg>
  `)}`,

  // 4. Standarisasi Penampilan (Page 7 & 8: Postur, Rambut, Seragam Standar vs Tidak Standar)
  standarPenampilan: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#F8FAFC"/>
      <rect x="0" y="0" width="800" height="8" fill="#E8A33D"/>

      <!-- Header -->
      <g transform="translate(40, 25)">
        <text x="0" y="24" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#1E293B">STANDARISASI PENAMPILAN PENGEMUDI ASSA</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748B">Perbandingan Standar Mutu vs Tidak Standar (Postur, Rambut, Seragam, &amp; Sepatu)</text>
      </g>

      <!-- Panel 1: Standar (Kiri) -->
      <g transform="translate(40, 80)">
        <rect width="340" height="340" rx="14" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
        <rect x="0" y="0" width="340" height="38" rx="14" fill="#10B981"/>
        <rect x="0" y="24" width="340" height="14" fill="#10B981"/>
        <text x="20" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">✓ PENAMPILAN STANDAR (BENAR)</text>

        <!-- Driver Figure Standar -->
        <g transform="translate(30, 60)">
          <circle cx="45" cy="30" r="22" fill="#FCD34D"/>
          <path d="M28 22 Q45 8 62 22" fill="#1E293B"/> <!-- Short Neat Hair -->
          <rect x="20" y="56" width="50" height="70" rx="8" fill="#1E3A8A"/> <!-- Blue Polo Inside Pants -->
          <rect x="38" y="56" width="14" height="24" fill="#F59E0B"/> <!-- ID Card -->
          <rect x="25" y="126" width="18" height="60" fill="#1E293B"/> <!-- Neat Pants -->
          <rect x="47" y="126" width="18" height="60" fill="#1E293B"/>
          <rect x="20" y="182" width="24" height="12" rx="4" fill="#000000"/> <!-- Black Shoes -->
          <rect x="47" y="182" width="24" height="12" rx="4" fill="#000000"/>
        </g>

        <g transform="translate(130, 60)">
          <text x="0" y="20" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#065F46">1. Postur &amp; Rambut:</text>
          <text x="0" y="38" font-family="system-ui, sans-serif" font-size="11" fill="#047857">• Rambut pendek &amp; rapih</text>
          <text x="0" y="54" font-family="system-ui, sans-serif" font-size="11" fill="#047857">• Tidak menutupi kening/telinga</text>
          <text x="0" y="70" font-family="system-ui, sans-serif" font-size="11" fill="#047857">• Wajah bersih, tidak berjenggot</text>

          <text x="0" y="102" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#065F46">2. Seragam &amp; Sepatu:</text>
          <text x="0" y="120" font-family="system-ui, sans-serif" font-size="11" fill="#047857">• Kemeja rapi dimasukkan</text>
          <text x="0" y="136" font-family="system-ui, sans-serif" font-size="11" fill="#047857">• Memakai ID Badge resmi</text>
          <text x="0" y="152" font-family="system-ui, sans-serif" font-size="11" fill="#047857">• Celana panjang kain gelap</text>
          <text x="0" y="168" font-family="system-ui, sans-serif" font-size="11" fill="#047857">• Sepatu pantofel hitam bersih</text>
        </g>
      </g>

      <!-- Panel 2: Tidak Standar (Kanan) -->
      <g transform="translate(420, 80)">
        <rect width="340" height="340" rx="14" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
        <rect x="0" y="0" width="340" height="38" rx="14" fill="#EF4444"/>
        <rect x="0" y="24" width="340" height="14" fill="#EF4444"/>
        <text x="20" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">✕ TIDAK STANDAR (DILARANG)</text>

        <!-- Driver Figure Tidak Standar -->
        <g transform="translate(30, 60)">
          <circle cx="45" cy="30" r="22" fill="#FCD34D"/>
          <path d="M22 18 Q45 2 68 28 Q45 42 22 28" fill="#1E293B"/> <!-- Long messy hair -->
          <rect x="18" y="56" width="54" height="80" rx="8" fill="#475569"/> <!-- Untucked Shirt -->
          <rect x="25" y="136" width="18" height="50" fill="#334155"/>
          <rect x="47" y="136" width="18" height="50" fill="#334155"/>
          <rect x="20" y="182" width="24" height="10" rx="4" fill="#B91C1C"/> <!-- Sandals / Non standard -->
          <rect x="47" y="182" width="24" height="10" rx="4" fill="#B91C1C"/>
        </g>

        <g transform="translate(130, 60)">
          <text x="0" y="20" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#991B1B">Pelanggaran Standar:</text>
          <text x="0" y="38" font-family="system-ui, sans-serif" font-size="11" fill="#B91C1C">• Rambut gondrong / menutup muka</text>
          <text x="0" y="56" font-family="system-ui, sans-serif" font-size="11" fill="#B91C1C">• Memakai topi saat melayani</text>
          <text x="0" y="74" font-family="system-ui, sans-serif" font-size="11" fill="#B91C1C">• Baju seragam dikeluarkan</text>
          <text x="0" y="92" font-family="system-ui, sans-serif" font-size="11" fill="#B91C1C">• Baju kusut / kotor / tanpa ID</text>
          <text x="0" y="110" font-family="system-ui, sans-serif" font-size="11" fill="#B91C1C">• Celana jeans / robek-robek</text>
          <text x="0" y="128" font-family="system-ui, sans-serif" font-size="11" fill="#B91C1C">• Memakai sandal / sepatu kotor</text>
          <text x="0" y="146" font-family="system-ui, sans-serif" font-size="11" fill="#B91C1C">• Aksesori perhiasan berlebihan</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 5. Pre-Drive Check Metode BALOK (Page 8, 9, 10)
  metodeBalok: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#141B26"/>
      <rect x="0" y="0" width="800" height="8" fill="#F59E0B"/>

      <!-- Header -->
      <g transform="translate(40, 25)">
        <text x="0" y="24" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#FFFFFF">PRE-DRIVE CHECK : METODE B A L O K (Perawatan 5 Menit)</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#94A3B8">Pemeriksaan Wajib Sebelum Menghidupkan Mesin &amp; Mengoperasikan Armada ASSA</text>
      </g>

      <!-- 5 Step Cards for B - A - L - O - K -->
      <!-- B -->
      <g transform="translate(40, 85)">
        <rect width="130" height="325" rx="12" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
        <rect x="0" y="0" width="130" height="46" rx="12" fill="#0284C7"/>
        <rect x="0" y="32" width="130" height="14" fill="#0284C7"/>
        <text x="12" y="28" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">B - BODY &amp; BAN</text>
        
        <circle cx="65" cy="85" r="28" fill="#0F172A" stroke="#38BDF8" stroke-width="3"/>
        <circle cx="65" cy="85" r="14" fill="#334155"/>
        
        <g transform="translate(10, 130)">
          <text x="0" y="15" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#38BDF8">• Bodi Mobil:</text>
          <text x="0" y="30" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Cek goresan / penyok sebelum jalan.</text>
          <text x="0" y="65" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#38BDF8">• Kondisi Ban:</text>
          <text x="0" y="80" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Ketebalan tapak ban &amp; tekanan angin.</text>
          <text x="0" y="115" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#38BDF8">• Ban Serep:</text>
          <text x="0" y="130" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Siap pakai &amp; terkunci kuat.</text>
        </g>
      </g>

      <!-- A -->
      <g transform="translate(185, 85)">
        <rect width="130" height="325" rx="12" fill="#1E293B" stroke="#06B6D4" stroke-width="2"/>
        <rect x="0" y="0" width="130" height="46" rx="12" fill="#0891B2"/>
        <rect x="0" y="32" width="130" height="14" fill="#0891B2"/>
        <text x="35" y="28" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">A - AIR</text>
        
        <!-- Water Droplet Icon Graphic -->
        <g transform="translate(45, 60)">
          <path d="M20 0 C20 0 0 25 0 35 C0 46 9 55 20 55 C31 55 40 46 40 35 C40 25 20 0 20 0 Z" fill="#06B6D4"/>
        </g>

        <g transform="translate(10, 130)">
          <text x="0" y="15" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#22D3EE">• Air Radiator:</text>
          <text x="0" y="30" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Level reservoir batas MAX / FULL.</text>
          <text x="0" y="65" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#22D3EE">• Air Wiper:</text>
          <text x="0" y="80" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Tabung wiper terisi cairan pembersih.</text>
          <text x="0" y="115" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#22D3EE">• Karet Wiper:</text>
          <text x="0" y="130" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Lentur &amp; menyapu kaca dengan bersih.</text>
        </g>
      </g>

      <!-- L -->
      <g transform="translate(330, 85)">
        <rect width="130" height="325" rx="12" fill="#1E293B" stroke="#EAB308" stroke-width="2"/>
        <rect x="0" y="0" width="130" height="46" rx="12" fill="#CA8A04"/>
        <rect x="0" y="32" width="130" height="14" fill="#CA8A04"/>
        <text x="25" y="28" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">L - LISTRIK</text>
        
        <!-- Lightning Battery Icon -->
        <g transform="translate(45, 65)">
          <rect width="40" height="45" rx="4" fill="#CA8A04"/>
          <path d="M22 6 L10 25 L20 25 L16 40 L30 20 L20 20 Z" fill="#FEF08A"/>
        </g>

        <g transform="translate(10, 130)">
          <text x="0" y="15" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FDE047">• Lampu Depan:</text>
          <text x="0" y="30" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Lampu utama dekat &amp; jauh menyala.</text>
          <text x="0" y="65" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FDE047">• Lampu Sinyal:</text>
          <text x="0" y="80" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Sein kiri, kanan, rem &amp; hazard aktif.</text>
          <text x="0" y="115" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FDE047">• Kutub Aki:</text>
          <text x="0" y="130" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Kencang &amp; bebas kerak karat.</text>
        </g>
      </g>

      <!-- O -->
      <g transform="translate(475, 85)">
        <rect width="130" height="325" rx="12" fill="#1E293B" stroke="#F97316" stroke-width="2"/>
        <rect x="0" y="0" width="130" height="46" rx="12" fill="#EA580C"/>
        <rect x="0" y="32" width="130" height="14" fill="#EA580C"/>
        <text x="35" y="28" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">O - OLI</text>
        
        <!-- Oil Can Icon -->
        <g transform="translate(45, 68)">
          <path d="M5 25 Q15 10 30 10 L35 15 L25 15 L25 35 L5 35 Z" fill="#F97316"/>
          <circle cx="35" cy="40" r="4" fill="#F97316"/>
        </g>

        <g transform="translate(10, 130)">
          <text x="0" y="15" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FB923C">• Oli Mesin:</text>
          <text x="0" y="30" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Cek dipstick pada garis batas aman.</text>
          <text x="0" y="65" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FB923C">• Minyak Rem:</text>
          <text x="0" y="80" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Cairan cukup, tidak bocor / rem blong.</text>
          <text x="0" y="115" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FB923C">• Power Steering:</text>
          <text x="0" y="130" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Minyak kemudi terisi standar.</text>
        </g>
      </g>

      <!-- K -->
      <g transform="translate(620, 85)">
        <rect width="140" height="325" rx="12" fill="#1E293B" stroke="#10B981" stroke-width="2"/>
        <rect x="0" y="0" width="140" height="46" rx="12" fill="#059669"/>
        <rect x="0" y="32" width="140" height="14" fill="#059669"/>
        <text x="8" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="900" fill="#FFFFFF">K - KERTAS &amp; ALAT</text>
        
        <!-- Document / Toolbox Icon -->
        <g transform="translate(50, 65)">
          <rect width="36" height="46" rx="4" fill="#10B981"/>
          <line x1="8" y1="12" x2="28" y2="12" stroke="#FFFFFF" stroke-width="2"/>
          <line x1="8" y1="20" x2="28" y2="20" stroke="#FFFFFF" stroke-width="2"/>
          <line x1="8" y1="28" x2="20" y2="28" stroke="#FFFFFF" stroke-width="2"/>
        </g>

        <g transform="translate(10, 130)">
          <text x="0" y="15" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#34D399">• Surat Kendaraan:</text>
          <text x="0" y="30" font-family="system-ui, sans-serif" font-size="9" fill="#E2E8F0">STNK, SIM &amp; KIR aktif.</text>
          <text x="0" y="60" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#34D399">• Emergency Kit:</text>
          <text x="0" y="75" font-family="system-ui, sans-serif" font-size="9" fill="#E2E8F0">APAR, Segitiga &amp; Kotak P3K.</text>
          <text x="0" y="105" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#34D399">• Tool Kit Lengkap:</text>
          <text x="0" y="120" font-family="system-ui, sans-serif" font-size="9" fill="#E2E8F0">Dongkrak &amp; kunci roda pas.</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 6. Job Desc TA REE / WEE (Page 11 & 12)
  jobDescTa: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#F8FAFC"/>
      <rect x="0" y="0" width="800" height="8" fill="#E8A33D"/>

      <g transform="translate(40, 25)">
        <text x="0" y="24" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#1E293B">JOB DESCRIPTION TRADE ASSISTANT (TA REE &amp; TA WEE)</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748B">Hubungan Operasional dengan Kendaraan &amp; Aktivitas Pendampingan Salesman</text>
      </g>

      <!-- Left Card: TA REE (Blind Van) -->
      <g transform="translate(40, 80)">
        <rect width="340" height="340" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <rect x="0" y="0" width="340" height="44" rx="14" fill="#1E3A8A"/>
        <rect x="0" y="30" width="340" height="14" fill="#1E3A8A"/>
        <text x="20" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">TA REE (Blind Van Operasional)</text>

        <g transform="translate(18, 60)">
          <text x="0" y="15" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">TUGAS KENDARAAN:</text>
          <text x="0" y="32" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Menjaga kebersihan luar &amp; kabin mobil.</text>
          <text x="0" y="48" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Cek masa berlaku KIR &amp; STNK unit.</text>
          <text x="0" y="64" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Menjaga kebersihan dan kelengkapan Tool Kit.</text>

          <line x1="0" y1="80" x2="304" y2="80" stroke="#E2E8F0" stroke-width="1"/>

          <text x="0" y="100" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">IN CALL MISSION (SALESMAN ACTIVITY):</text>
          <text x="0" y="118" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Memuat barang dari logistik ke armada pagi hari.</text>
          <text x="0" y="134" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Antar salesman ke setiap outlet mitra.</text>
          <text x="0" y="150" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Serahkan barang ke toko sesuai pesanan/invoice.</text>
          <text x="0" y="166" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Pisahkan produk jual vs produk expired/rusak.</text>
          <text x="0" y="182" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Bantu pasang media display promosi &amp; POSM.</text>
          <text x="0" y="198" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Rapihkan nota tol, parkir, dan BBM operasional.</text>
        </g>
      </g>

      <!-- Right Card: TA WEE (L300 & Truk) -->
      <g transform="translate(420, 80)">
        <rect width="340" height="340" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <rect x="0" y="0" width="340" height="44" rx="14" fill="#047857"/>
        <rect x="0" y="30" width="340" height="14" fill="#047857"/>
        <text x="20" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">TA WEE (L300 &amp; Truk 4/6 Roda)</text>

        <g transform="translate(18, 60)">
          <text x="0" y="15" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#047857">TUGAS KENDARAAN:</text>
          <text x="0" y="32" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Cek armada muatan berat &amp; hidrolik/bak.</text>
          <text x="0" y="48" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Periksa pengikatan barang agar tidak jatuh.</text>
          <text x="0" y="64" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Pastikan rem angin &amp; tekanan ban optimal.</text>

          <line x1="0" y1="80" x2="304" y2="80" stroke="#E2E8F0" stroke-width="1"/>

          <text x="0" y="100" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#047857">IN CALL MISSION (WHOLESALER ACTIVITY):</text>
          <text x="0" y="118" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Antar salesman ke outlet grosir / Wholesaler.</text>
          <text x="0" y="134" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Kawal muatan karton bernilai tinggi.</text>
          <text x="0" y="150" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Serah terima faktur &amp; tanda terima toko.</text>
          <text x="0" y="166" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Cek kesesuaian fisik muatan dengan BPPB.</text>
          <text x="0" y="182" font-family="system-ui, sans-serif" font-size="10.5" fill="#334155">• Jaga integritas uang pembayaran tunai/LPU.</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 7. Emergency Call & Anti Fraud (Page 13 & 14)
  emergencyAndFraud: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#141B26"/>
      <rect x="0" y="0" width="800" height="8" fill="#EF4444"/>

      <!-- Header -->
      <g transform="translate(40, 25)">
        <text x="0" y="24" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#FFFFFF">EMERGENCY CALL &amp; PENGENDALIAN FRAUD (BPPB / LPU)</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#94A3B8">Alur Kontak Darurat 24 Jam ASSA &amp; Prosedur Pencegahan Selisih Uang Barang</text>
      </g>

      <!-- Left Card: Emergency Call Diagram -->
      <g transform="translate(40, 80)">
        <rect width="340" height="340" rx="14" fill="#1E293B" stroke="#DC2626" stroke-width="2"/>
        <rect x="0" y="0" width="340" height="40" rx="14" fill="#B91C1C"/>
        <rect x="0" y="26" width="340" height="14" fill="#B91C1C"/>
        <text x="20" y="26" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#FFFFFF">🚨 NOMOR KONTAK DARURAT (EMERGENCY)</text>

        <!-- Incidents -->
        <g transform="translate(20, 55)">
          <rect width="300" height="38" rx="8" fill="#0F172A" stroke="#475569"/>
          <text x="14" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#F87171">KECELAKAAN • PENCURIAN • UNIT TROUBLE</text>
        </g>

        <!-- Contacts -->
        <g transform="translate(20, 110)">
          <!-- 1 -->
          <rect width="300" height="54" rx="8" fill="#0F172A"/>
          <circle cx="28" cy="27" r="14" fill="#3B82F6"/>
          <text x="22" y="32" font-family="system-ui, sans-serif" font-size="14" fill="#FFFFFF">👤</text>
          <text x="54" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">KORDINASI KOORDINATOR DRIVER</text>
          <text x="54" y="38" font-family="system-ui, sans-serif" font-size="10" fill="#94A3B8">Hubungi Operation Lead / Branch PIC</text>

          <!-- 2 -->
          <g transform="translate(0, 64)">
            <rect width="300" height="54" rx="8" fill="#0F172A"/>
            <circle cx="28" cy="27" r="14" fill="#10B981"/>
            <text x="22" y="32" font-family="system-ui, sans-serif" font-size="14" fill="#FFFFFF">📞</text>
            <text x="54" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">SOLUTION CENTER ASSA</text>
            <text x="54" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#34D399">1500 - 369</text>
          </g>

          <!-- 3 -->
          <g transform="translate(0, 128)">
            <rect width="300" height="54" rx="8" fill="#0F172A"/>
            <circle cx="28" cy="27" r="14" fill="#F59E0B"/>
            <text x="22" y="32" font-family="system-ui, sans-serif" font-size="14" fill="#FFFFFF">📱</text>
            <text x="54" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">INCIDENT CALL CENTER (HMS)</text>
            <text x="54" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#FBBF24">0878 - 5140 - 1333</text>
          </g>
        </g>
      </g>

      <!-- Right Card: Anti Fraud SOP (Page 14) -->
      <g transform="translate(420, 80)">
        <rect width="340" height="340" rx="14" fill="#1E293B" stroke="#F59E0B" stroke-width="2"/>
        <rect x="0" y="0" width="340" height="40" rx="14" fill="#D97706"/>
        <rect x="0" y="26" width="340" height="14" fill="#D97706"/>
        <text x="20" y="26" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#FFFFFF">🛡️ ALUR PENGENDALIAN FRAUD (BPPB/LPU)</text>

        <g transform="translate(18, 55)">
          <!-- Pre Journey -->
          <rect width="304" height="66" rx="8" fill="#0F172A"/>
          <text x="14" y="20" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">1. PRE JOURNEY (Sebelum Jalan):</text>
          <text x="14" y="36" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Pastikan muatan sesuai BPPB awal.</text>
          <text x="14" y="50" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#F87171">• DILARANG terima BPPB tanpa hitung fisik!</text>

          <!-- On Journey -->
          <g transform="translate(0, 74)">
            <rect width="304" height="74" rx="8" fill="#0F172A"/>
            <text x="14" y="20" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">2. ON JOURNEY (Saat Distribusi):</text>
            <text x="14" y="36" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Kirim barang sesuai nota pesanan toko.</text>
            <text x="14" y="50" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Hitung uang tunai hasil penjualan (LPU).</text>
            <text x="14" y="64" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Lakukan stock opname berjalan secara berkala.</text>
          </g>

          <!-- Post Journey -->
          <g transform="translate(0, 156)">
            <rect width="304" height="66" rx="8" fill="#0F172A"/>
            <text x="14" y="20" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">3. POST JOURNEY (Sore Hari):</text>
            <text x="14" y="36" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">• Cek sisa barang sebelum kembali ke logistik.</text>
            <text x="14" y="50" font-family="system-ui, sans-serif" font-size="10" fill="#34D399">• Pastikan TIDAK ADA selisih BPPB, LPU, &amp; Kas!</text>
          </g>
        </g>
      </g>
    </svg>
  `)}`,

  // 8. Defensive Driving & 3-Second Rule (Page 15 & 16)
  threeSecondRule: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#0F172A"/>
      <rect x="0" y="0" width="800" height="8" fill="#E8A33D"/>

      <!-- Header -->
      <g transform="translate(40, 25)">
        <text x="0" y="24" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#FFFFFF">DEFENSIVE DRIVING : ATURAN JARAK IRING 3 DETIK</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#94A3B8">Formula Standar Pencegahan Kecelakaan : S E E • E V A L U A T E • E X E C U T E</text>
      </g>

      <!-- Highway Graphic Simulation (Page 16 Diagram) -->
      <g transform="translate(40, 80)">
        <rect width="720" height="180" rx="14" fill="#1E293B" stroke="#334155" stroke-width="2"/>
        
        <!-- Road Asphalt -->
        <rect x="20" y="40" width="680" height="100" fill="#334155" rx="8"/>
        <!-- Road Stripes -->
        <line x1="40" y1="90" x2="100" y2="90" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="20,15"/>
        <line x1="120" y1="90" x2="680" y2="90" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="30,20"/>

        <!-- Static Object (Pole / Tree) -->
        <g transform="translate(430, 20)">
          <rect x="0" y="0" width="6" height="50" fill="#94A3B8"/>
          <circle cx="3" cy="6" r="10" fill="#EAB308"/>
          <text x="-35" y="-6" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#FDE047">BENDA STATIS (TIANG)</text>
        </g>

        <!-- Lead Car (Vehicle in front) -->
        <g transform="translate(520, 60)">
          <rect width="90" height="40" rx="8" fill="#38BDF8"/>
          <rect x="65" y="6" width="18" height="28" rx="4" fill="#0284C7"/>
          <circle cx="20" cy="40" r="8" fill="#0F172A"/>
          <circle cx="70" cy="40" r="8" fill="#0F172A"/>
          <text x="12" y="24" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#0F172A">Mobil Depan</text>
        </g>

        <!-- ASSA Driver Car -->
        <g transform="translate(60, 60)">
          <rect width="110" height="40" rx="8" fill="#F59E0B"/>
          <rect x="15" y="6" width="30" height="28" rx="4" fill="#B45309"/>
          <circle cx="30" cy="40" r="8" fill="#0F172A"/>
          <circle cx="85" cy="40" r="8" fill="#0F172A"/>
          <text x="18" y="24" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#000000">Armada ASSA</text>
        </g>

        <!-- Distance Measurement Bracket -->
        <g transform="translate(180, 105)">
          <line x1="0" y1="20" x2="330" y2="20" stroke="#F87171" stroke-width="3"/>
          <line x1="0" y1="12" x2="0" y2="28" stroke="#F87171" stroke-width="3"/>
          <line x1="330" y1="12" x2="330" y2="28" stroke="#F87171" stroke-width="3"/>
          <rect x="60" y="8" width="210" height="24" rx="6" fill="#DC2626"/>
          <text x="70" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">JARAK AMAN MINIMAL : 3 DETIK</text>
        </g>
      </g>

      <!-- Bottom Guidance Box -->
      <g transform="translate(40, 275)">
        <rect width="720" height="145" rx="14" fill="#1E293B" stroke="#475569" stroke-width="1.5"/>
        <text x="20" y="28" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#FBBF24">CARA MENGHITUNG THREE SECOND RULE:</text>
        
        <text x="20" y="54" font-family="system-ui, sans-serif" font-size="11.5" fill="#E2E8F0">1. Saat mobil depan melewati tiang/pohon, mulai ucapkan:</text>
        <text x="35" y="74" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#38BDF8">"Seribu dan satu, seribu dan dua, seribu dan tiga"</text>
        
        <text x="20" y="98" font-family="system-ui, sans-serif" font-size="11.5" fill="#E2E8F0">2. Jika mobil Anda melewati tiang tepat setelah hitungan selesai, jarak iring Anda AMAN.</text>
        <text x="20" y="120" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#F87171">⚠️ Jika cuaca hujan / gelap / muatan berat: TAMBAHKAN menjadi 5 DETIK atau lebih!</text>
      </g>
    </svg>
  `)}`,

  // 9. Rambu Lalu Lintas UULAJ (Page 19, 20, 21, 22)
  rambuLaluLintas: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#F8FAFC"/>
      <rect x="0" y="0" width="800" height="8" fill="#E8A33D"/>

      <g transform="translate(40, 25)">
        <text x="0" y="24" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#1E293B">RAMBU LALU LINTAS &amp; MARKA JALAN (UU NO. 22 TAHUN 2009)</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748B">Keputusan Menteri Perhubungan No. KM 17 Tahun 1991</text>
      </g>

      <!-- 4 Categories Grid -->
      <!-- 1. Peringatan (Kuning) -->
      <g transform="translate(40, 80)">
        <rect width="165" height="340" rx="12" fill="#FEFCE8" stroke="#EAB308" stroke-width="2"/>
        <rect x="0" y="0" width="165" height="36" rx="12" fill="#EAB308"/>
        <rect x="0" y="22" width="165" height="14" fill="#EAB308"/>
        <text x="12" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#1E293B">1. PERINGATAN</text>

        <!-- Sign 1: Diamond Curve -->
        <g transform="translate(50, 55)">
          <rect width="40" height="40" rx="4" fill="#FACC15" stroke="#000000" stroke-width="2" transform="rotate(45 20 20)"/>
          <path d="M12 28 Q20 12 28 20" stroke="#000" stroke-width="4" fill="none"/>
        </g>
        <text x="10" y="125" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#854D0E">Kuning = Bahaya</text>
        <text x="10" y="142" font-family="system-ui, sans-serif" font-size="9.5" fill="#713F12">• Tikungan tajam</text>
        <text x="10" y="158" font-family="system-ui, sans-serif" font-size="9.5" fill="#713F12">• Tanjakan / turunan</text>
        <text x="10" y="174" font-family="system-ui, sans-serif" font-size="9.5" fill="#713F12">• Penyempitan jalan</text>
        <text x="10" y="190" font-family="system-ui, sans-serif" font-size="9.5" fill="#713F12">• Tanah longsor / licin</text>
      </g>

      <!-- 2. Larangan (Merah) -->
      <g transform="translate(225, 80)">
        <rect width="165" height="340" rx="12" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
        <rect x="0" y="0" width="165" height="36" rx="12" fill="#EF4444"/>
        <rect x="0" y="22" width="165" height="14" fill="#EF4444"/>
        <text x="15" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">2. LARANGAN</text>

        <!-- Sign 2: No Stop S Circle -->
        <g transform="translate(55, 55)">
          <circle cx="26" cy="26" r="24" fill="#FFFFFF" stroke="#DC2626" stroke-width="6"/>
          <text x="19" y="35" font-family="system-ui, sans-serif" font-size="24" font-weight="900" fill="#000000">S</text>
          <line x1="8" y1="8" x2="44" y2="44" stroke="#DC2626" stroke-width="5"/>
        </g>
        <text x="10" y="125" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#991B1B">Merah = Dilarang</text>
        <text x="10" y="142" font-family="system-ui, sans-serif" font-size="9.5" fill="#991B1B">• Dilarang Berhenti (S)</text>
        <text x="10" y="158" font-family="system-ui, sans-serif" font-size="9.5" fill="#991B1B">• Dilarang Parkir (P)</text>
        <text x="10" y="174" font-family="system-ui, sans-serif" font-size="9.5" fill="#991B1B">• Batas tonase &amp; tinggi</text>
        <text x="10" y="190" font-family="system-ui, sans-serif" font-size="9.5" fill="#991B1B">• Dilarang masuk mobil/motor</text>
      </g>

      <!-- 3. Perintah (Biru) -->
      <g transform="translate(410, 80)">
        <rect width="165" height="340" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
        <rect x="0" y="0" width="165" height="36" rx="12" fill="#2563EB"/>
        <rect x="0" y="22" width="165" height="14" fill="#2563EB"/>
        <text x="18" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">3. PERINTAH</text>

        <!-- Sign 3: Blue Circle Arrow -->
        <g transform="translate(55, 55)">
          <circle cx="26" cy="26" r="24" fill="#2563EB"/>
          <path d="M14 26 L30 26 L22 18 M30 26 L22 34" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none"/>
        </g>
        <text x="10" y="125" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1E40AF">Biru = Wajib Ikuti</text>
        <text x="10" y="142" font-family="system-ui, sans-serif" font-size="9.5" fill="#1E40AF">• Wajib belok arah panah</text>
        <text x="10" y="158" font-family="system-ui, sans-serif" font-size="9.5" fill="#1E40AF">• Wajib ikuti bundaran</text>
        <text x="10" y="174" font-family="system-ui, sans-serif" font-size="9.5" fill="#1E40AF">• Kecepatan minimal 60 km</text>
        <text x="10" y="190" font-family="system-ui, sans-serif" font-size="9.5" fill="#1E40AF">• Jalur pejalan kaki</text>
      </g>

      <!-- 4. Petunjuk (Hijau/Coklat) -->
      <g transform="translate(595, 80)">
        <rect width="165" height="340" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
        <rect x="0" y="0" width="165" height="36" rx="12" fill="#059669"/>
        <rect x="0" y="22" width="165" height="14" fill="#059669"/>
        <text x="18" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">4. PETUNJUK</text>

        <!-- Sign 4: Green Highway Sign -->
        <g transform="translate(48, 55)">
          <rect width="65" height="46" rx="6" fill="#059669" stroke="#FFFFFF" stroke-width="2"/>
          <text x="8" y="28" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FFFFFF">JALAN TOL</text>
        </g>
        <text x="10" y="125" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#065F46">Hijau/Coklat/Biru</text>
        <text x="10" y="142" font-family="system-ui, sans-serif" font-size="9.5" fill="#065F46">• Petunjuk jurusan kota</text>
        <text x="10" y="158" font-family="system-ui, sans-serif" font-size="9.5" fill="#065F46">• Terminal &amp; Stasiun KA</text>
        <text x="10" y="174" font-family="system-ui, sans-serif" font-size="9.5" fill="#065F46">• Tempat Parkir resmi (P)</text>
        <text x="10" y="190" font-family="system-ui, sans-serif" font-size="9.5" fill="#065F46">• Fasilitas umum &amp; SPBU</text>
      </g>
    </svg>
  `)}`,

  // 10. Dokumen Operasional: WSF, SPL, BASTK, Kartu Service Kuning (Page 24, 25, 26, 27)
  dokumenOperasional: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#F8FAFC"/>
      <rect x="0" y="0" width="800" height="8" fill="#E8A33D"/>

      <g transform="translate(40, 25)">
        <text x="0" y="24" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#1E293B">DOKUMEN OPERASIONAL RESMI DRIVER ASSA</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748B">Formulir WSF, SPL Lembur, BASTK Serah Terima, &amp; Kartu Service Mobil Kuning</text>
      </g>

      <!-- 4 Documents Mini Panels -->
      <!-- 1. WSF (Working Schedule Form) -->
      <g transform="translate(40, 80)">
        <rect width="165" height="340" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <rect x="0" y="0" width="165" height="34" rx="12" fill="#1E293B"/>
        <rect x="0" y="20" width="165" height="14" fill="#1E293B"/>
        <text x="12" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">1. WSF (Jadwal Kerja)</text>

        <g transform="translate(10, 48)">
          <rect width="145" height="90" fill="#F1F5F9" stroke="#94A3B8"/>
          <!-- Table Lines -->
          <line x1="0" y1="20" x2="145" y2="20" stroke="#94A3B8" stroke-width="1.5"/>
          <line x1="30" y1="0" x2="30" y2="90" stroke="#94A3B8"/>
          <line x1="90" y1="0" x2="90" y2="90" stroke="#94A3B8"/>
          <text x="4" y="14" font-family="system-ui, sans-serif" font-size="8" font-weight="700">Tgl</text>
          <text x="35" y="14" font-family="system-ui, sans-serif" font-size="8" font-weight="700">Jam Kerja</text>
          <text x="95" y="14" font-family="system-ui, sans-serif" font-size="8" font-weight="700">TTD User</text>
        </g>
        <text x="10" y="160" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0F172A">Ketentuan WSF:</text>
        <text x="10" y="178" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Diisi setiap hari kerja</text>
        <text x="10" y="194" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Wajib tanda tangan user</text>
        <text x="10" y="210" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Kirim sebelum tgl 5</text>
      </g>

      <!-- 2. SPL (Surat Perintah Lembur) -->
      <g transform="translate(225, 80)">
        <rect width="165" height="340" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <rect x="0" y="0" width="165" height="34" rx="12" fill="#1E293B"/>
        <rect x="0" y="20" width="165" height="14" fill="#1E293B"/>
        <text x="15" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">2. SPL (Lembur)</text>

        <g transform="translate(10, 48)">
          <rect width="145" height="90" fill="#F1F5F9" stroke="#94A3B8"/>
          <line x1="0" y1="20" x2="145" y2="20" stroke="#94A3B8" stroke-width="1.5"/>
          <text x="6" y="14" font-family="system-ui, sans-serif" font-size="8" font-weight="700">Jam Awal - Akhir</text>
          <text x="90" y="14" font-family="system-ui, sans-serif" font-size="8" font-weight="700">TTD Spv</text>
        </g>
        <text x="10" y="160" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0F172A">Ketentuan SPL:</text>
        <text x="10" y="178" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Jika kerja melebihi shift</text>
        <text x="10" y="194" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Disetujui supervisor</text>
        <text x="10" y="210" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Dasar hitung lembur</text>
      </g>

      <!-- 3. BASTK (Serah Terima Kendaraan) -->
      <g transform="translate(410, 80)">
        <rect width="165" height="340" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <rect x="0" y="0" width="165" height="34" rx="12" fill="#1E293B"/>
        <rect x="0" y="20" width="165" height="14" fill="#1E293B"/>
        <text x="18" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">3. FORM BASTK</text>

        <g transform="translate(10, 48)">
          <rect width="145" height="90" fill="#F1F5F9" stroke="#94A3B8"/>
          <!-- Car Diagram Skeleton -->
          <rect x="40" y="15" width="65" height="30" rx="6" fill="#CBD5E1"/>
          <text x="25" y="65" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" fill="#475569">Checklist Kondisi Bodi</text>
        </g>
        <text x="10" y="160" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0F172A">Ketentuan BASTK:</text>
        <text x="10" y="178" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Saat terima &amp; kembalikan unit</text>
        <text x="10" y="194" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Catat kilometer &amp; bensin</text>
        <text x="10" y="210" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Tandai jika ada baret</text>
      </g>

      <!-- 4. Kartu Service Siluet Mobil Kuning ASSA -->
      <g transform="translate(595, 80)">
        <rect width="165" height="340" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
        <rect x="0" y="0" width="165" height="34" rx="12" fill="#D97706"/>
        <rect x="0" y="20" width="165" height="14" fill="#D97706"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FFFFFF">4. KARTU SERVICE</text>

        <!-- Yellow Car Cutout Shape Graphic (Page 27) -->
        <g transform="translate(15, 55)">
          <path d="M10 25 Q20 5 45 5 L90 5 Q115 5 125 25 L135 35 Q135 50 120 50 L15 50 Q0 50 0 35 Z" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
          <text x="35" y="25" font-family="system-ui, sans-serif" font-size="9" font-weight="900" fill="#1E293B">assa</text>
          <text x="25" y="38" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#1E293B">Kartu Service</text>
          <text x="20" y="47" font-family="system-ui, sans-serif" font-size="7" font-weight="800" fill="#B45309">1500 - 369</text>
        </g>
        <text x="10" y="160" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0F172A">Jadwal Perawatan:</text>
        <text x="10" y="178" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Pantau KM service rutin</text>
        <text x="10" y="194" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Laporkan ke bengkel resmi</text>
        <text x="10" y="210" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">• Simpan rapi di dashboard</text>
      </g>
    </svg>
  `)}`,

  // 10. Passenger BAB I - Standarisasi Penampilan Pengemudi ASSA Rent (Page 1)
  passengerBab1Penampilan: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#0F172A"/>
      <rect x="0" y="0" width="800" height="8" fill="#F59E0B"/>

      <!-- Header -->
      <g transform="translate(40, 24)">
        <rect width="100" height="28" rx="6" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="12" y="19" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#FBBF24">BAB I</text>
        <text x="115" y="20" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">STANDARISASI PENAMPILAN PENGEMUDI ASSA RENT</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" fill="#94A3B8">Smart Driver PT. Duta Mitra Solusindo • Buku Panduan Pengemudi ASSA</text>
      </g>

      <!-- 3 Pillars Grid -->
      <!-- 1. Postur Tubuh Proporsional -->
      <g transform="translate(40, 85)">
        <rect width="225" height="335" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
        <rect x="0" y="0" width="225" height="38" rx="12" fill="#F59E0B"/>
        <rect x="0" y="24" width="225" height="14" fill="#F59E0B"/>
        <text x="12" y="24" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#0F172A">1. POSTUR PROPORSONAL</text>

        <!-- Figure Illustration -->
        <g transform="translate(65, 50)">
          <rect width="95" height="140" rx="8" fill="#0F172A"/>
          <circle cx="47" cy="22" r="14" fill="#FDE68A"/>
          <path d="M37 18 Q47 10 57 18" fill="#1E293B"/>
          <!-- Shirt -->
          <rect x="29" y="38" width="36" height="46" rx="4" fill="#E2E8F0"/>
          <!-- Batik Pattern hint -->
          <line x1="33" y1="44" x2="61" y2="44" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>
          <line x1="33" y1="54" x2="61" y2="54" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>
          <!-- Pants -->
          <rect x="32" y="84" width="13" height="38" fill="#1E293B"/>
          <rect x="49" y="84" width="13" height="38" fill="#1E293B"/>
          <!-- Shoes -->
          <rect x="28" y="120" width="17" height="8" rx="2" fill="#000000"/>
          <rect x="49" y="120" width="17" height="8" rx="2" fill="#000000"/>
          <!-- Badge -->
          <rect x="15" y="128" width="65" height="14" rx="3" fill="#10B981"/>
          <text x="21" y="138" font-family="system-ui, sans-serif" font-size="8" font-weight="800" fill="#FFFFFF">STANDAR</text>
        </g>

        <!-- Requirements -->
        <g transform="translate(14, 205)">
          <text x="0" y="14" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">Definisi Proporsional:</text>
          <text x="0" y="32" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Tinggi badan tidak terlalu</text>
          <text x="10" y="46" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">tinggi atau pendek.</text>
          <text x="0" y="66" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Berat badan tidak terlalu</text>
          <text x="10" y="80" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">gemuk atau kurus.</text>
          <text x="0" y="102" font-family="system-ui, sans-serif" font-size="9.5" fill="#94A3B8">• Siap fisik prima &amp; sehat.</text>
        </g>
      </g>

      <!-- 2. Rambut Rapi -->
      <g transform="translate(285, 85)">
        <rect width="225" height="335" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
        <rect x="0" y="0" width="225" height="38" rx="12" fill="#3B82F6"/>
        <rect x="0" y="24" width="225" height="14" fill="#3B82F6"/>
        <text x="14" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">2. RAMBUT RAPI</text>

        <!-- Hair Diagram -->
        <g transform="translate(45, 50)">
          <!-- Front View -->
          <rect x="0" y="0" width="65" height="85" rx="6" fill="#0F172A"/>
          <circle cx="32" cy="30" r="18" fill="#FDE68A"/>
          <path d="M16 26 Q32 12 48 26" fill="#1E293B"/> <!-- Neat Hair -->
          <text x="12" y="74" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#94A3B8">Tampak Depan</text>

          <!-- Back View -->
          <rect x="72" y="0" width="65" height="85" rx="6" fill="#0F172A"/>
          <circle cx="104" cy="30" r="18" fill="#1E293B"/> <!-- Full Hair back -->
          <rect x="94" y="44" width="20" height="14" rx="2" fill="#E2E8F0"/> <!-- Collar -->
          <text x="82" y="74" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#94A3B8">Tampak Belakang</text>
        </g>

        <!-- Requirements -->
        <g transform="translate(14, 150)">
          <text x="0" y="14" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#60A5FA">Ukuran Rambut Rapi:</text>
          <text x="0" y="32" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Rambut depan tidak</text>
          <text x="10" y="46" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">menutupi kening / wajah.</text>
          <text x="0" y="66" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Tidak menyentuh daun telinga.</text>
          <text x="0" y="86" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Rambut belakang tidak</text>
          <text x="10" y="100" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">melebihi kerah baju.</text>
          <text x="0" y="120" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#EF4444">• Dilarang memakai topi.</text>
        </g>
      </g>

      <!-- 3. Pakaian Seragam Bersih & Rapi -->
      <g transform="translate(530, 85)">
        <rect width="230" height="335" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
        <rect x="0" y="0" width="230" height="38" rx="12" fill="#10B981"/>
        <rect x="0" y="24" width="230" height="14" fill="#10B981"/>
        <text x="14" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">3. SERAGAM &amp; SEPATU</text>

        <g transform="translate(18, 50)">
          <!-- Shirt & accessories visual -->
          <rect width="194" height="85" rx="6" fill="#0F172A"/>
          <path d="M30 20 L50 20 L55 35 L40 40 L25 35 Z" fill="#E2E8F0"/>
          <!-- Watch & Ring -->
          <circle cx="95" cy="35" r="12" fill="#F59E0B" stroke="#D97706" stroke-width="2"/>
          <text x="90" y="38" font-family="system-ui, sans-serif" font-size="7" font-weight="800" fill="#000000">⌚</text>
          <!-- Shoes -->
          <rect x="135" y="28" width="42" height="18" rx="4" fill="#000000" stroke="#475569" stroke-width="1.5"/>
          <text x="145" y="40" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF">👞 Hitam</text>
        </g>

        <!-- Requirements -->
        <g transform="translate(14, 150)">
          <text x="0" y="14" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#34D399">Standar Pakaian &amp; Sepatu:</text>
          <text x="0" y="32" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Pakaian seragam disetrika</text>
          <text x="10" y="46" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">rapi dan tidak kusut.</text>
          <text x="0" y="66" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Memakai aksesoris secukupnya</text>
          <text x="10" y="80" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">(jam tangan &amp; cincin).</text>
          <text x="0" y="100" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Sepatu hitam bersih &amp; disemir.</text>
          <text x="0" y="120" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• ID Card resmi terpasang rapi.</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 11. Passenger BAB II - Sebelum Melayani (Metode BALOK)
  passengerBab2PreDriveBalok: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#0F172A"/>
      <rect x="0" y="0" width="800" height="8" fill="#3B82F6"/>

      <!-- Header -->
      <g transform="translate(40, 24)">
        <rect width="100" height="28" rx="6" fill="#1E293B" stroke="#3B82F6" stroke-width="1.5"/>
        <text x="12" y="19" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#60A5FA">BAB II</text>
        <text x="115" y="20" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">SEBELUM MELAYANI : PRE-DRIVE CHECK METODE B A L O K</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" fill="#94A3B8">Pengecekan Rutin 5 Menit Kendaraan Sebelum Memulai Perjalanan • ASSA Driver Services</text>
      </g>

      <!-- 5 BALOK Cards Horizontal -->
      <!-- B: Body & Ban -->
      <g transform="translate(40, 85)">
        <rect width="135" height="335" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="135" height="36" rx="10" fill="#EF4444"/>
        <rect x="0" y="22" width="135" height="14" fill="#EF4444"/>
        <text x="10" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#FFFFFF">B - BODY &amp; BAN</text>
        
        <g transform="translate(10, 48)">
          <circle cx="57" cy="30" r="24" fill="#0F172A" stroke="#EF4444" stroke-width="3"/>
          <circle cx="57" cy="30" r="10" fill="#64748B"/>
          <text x="0" y="76" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FCA5A5">Pemeriksaan:</text>
          <text x="0" y="96" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Bodi mulus / baret</text>
          <text x="0" y="114" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Tapak &amp; dinding ban</text>
          <text x="0" y="132" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Tekanan angin depan,</text>
          <text x="8" y="146" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">belakang &amp; serep</text>
          <text x="0" y="170" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Baut roda kencang</text>
        </g>
      </g>

      <!-- A: Air -->
      <g transform="translate(185, 85)">
        <rect width="135" height="335" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="135" height="36" rx="10" fill="#0EA5E9"/>
        <rect x="0" y="22" width="135" height="14" fill="#0EA5E9"/>
        <text x="22" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#FFFFFF">A - AIR</text>
        
        <g transform="translate(10, 48)">
          <rect x="35" y="10" width="45" height="40" rx="6" fill="#0F172A" stroke="#0EA5E9" stroke-width="2"/>
          <path d="M42 35 Q57 20 72 35" fill="#38BDF8" opacity="0.8"/>
          <text x="0" y="76" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#7DD3FC">Pemeriksaan:</text>
          <text x="0" y="96" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Air radiator / coolant</text>
          <text x="8" y="110" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">dalam batas cukup</text>
          <text x="0" y="132" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Air wiper terisi</text>
          <text x="8" y="146" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">sesuai standar</text>
          <text x="0" y="170" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Semprotan wiper lancar</text>
        </g>
      </g>

      <!-- L: Listrik -->
      <g transform="translate(330, 85)">
        <rect width="135" height="335" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="135" height="36" rx="10" fill="#F59E0B"/>
        <rect x="0" y="22" width="135" height="14" fill="#F59E0B"/>
        <text x="15" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#0F172A">L - LISTRIK</text>
        
        <g transform="translate(10, 48)">
          <rect x="32" y="10" width="50" height="40" rx="6" fill="#0F172A" stroke="#F59E0B" stroke-width="2"/>
          <text x="44" y="36" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FBBF24">⚡</text>
          <text x="0" y="76" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FCD34D">Pemeriksaan:</text>
          <text x="0" y="96" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Lampu depan, rem,</text>
          <text x="8" y="110" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">sein &amp; hazard</text>
          <text x="0" y="132" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Kutub positif &amp; negatif</text>
          <text x="8" y="146" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">aki/baterai kencang</text>
          <text x="0" y="170" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Klakson menyala nyaring</text>
        </g>
      </g>

      <!-- O: Oli -->
      <g transform="translate(475, 85)">
        <rect width="135" height="335" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="135" height="36" rx="10" fill="#10B981"/>
        <rect x="0" y="22" width="135" height="14" fill="#10B981"/>
        <text x="24" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#FFFFFF">O - OLI</text>
        
        <g transform="translate(10, 48)">
          <circle cx="57" cy="30" r="22" fill="#0F172A" stroke="#10B981" stroke-width="2"/>
          <text x="47" y="37" font-family="system-ui, sans-serif" font-size="16" font-weight="900" fill="#34D399">🛢</text>
          <text x="0" y="76" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#6EE7B7">Pemeriksaan:</text>
          <text x="0" y="96" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Level oli mesin</text>
          <text x="8" y="110" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">(pada dipstick aman)</text>
          <text x="0" y="132" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Oli power steering</text>
          <text x="0" y="152" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Oli rem dalam batas</text>
          <text x="8" y="166" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">cukup (antara min-max)</text>
        </g>
      </g>

      <!-- K: Kelengkapan & Kertas -->
      <g transform="translate(620, 85)">
        <rect width="140" height="335" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="140" height="36" rx="10" fill="#8B5CF6"/>
        <rect x="0" y="22" width="140" height="14" fill="#8B5CF6"/>
        <text x="6" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">K - KERTAS &amp; ALAT</text>
        
        <g transform="translate(10, 48)">
          <rect x="35" y="10" width="50" height="40" rx="4" fill="#0F172A" stroke="#8B5CF6" stroke-width="2"/>
          <text x="44" y="35" font-family="system-ui, sans-serif" font-size="14" font-weight="900" fill="#C4B5FD">📋</text>
          <text x="0" y="76" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#C4B5FD">Pemeriksaan:</text>
          <text x="0" y="96" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• STNK &amp; SIM aktif</text>
          <text x="0" y="114" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Kunci roda &amp; dongkrak</text>
          <text x="0" y="132" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Segitiga pengaman</text>
          <text x="0" y="150" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Kotak P3K &amp; APAR</text>
          <text x="0" y="170" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Ban serep siap pakai</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 12. Passenger BAB III - Saat Melayani (Sikap & Etika Driver)
  passengerBab3SaatMelayani: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#0F172A"/>
      <rect x="0" y="0" width="800" height="8" fill="#10B981"/>

      <!-- Header -->
      <g transform="translate(40, 24)">
        <rect width="100" height="28" rx="6" fill="#1E293B" stroke="#10B981" stroke-width="1.5"/>
        <text x="12" y="19" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#34D399">BAB III</text>
        <text x="115" y="20" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">SAAT MELAYANI : SIKAP DAN PERILAKU PENGEMUDI</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" fill="#94A3B8">Etika Pelayanan Prima Penumpang • ASSA Rent PT Duta Mitra Solusindo</text>
      </g>

      <!-- 6 Service Protocol Cards -->
      <!-- 1. Salam Sapa & Buka Pintu -->
      <g transform="translate(40, 80)">
        <rect width="225" height="160" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="225" height="32" rx="10" fill="#10B981"/>
        <rect x="0" y="18" width="225" height="14" fill="#10B981"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">1. SALAM, SAPA &amp; BUKA PINTU</text>
        <text x="12" y="54" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Beri salam &amp; sapa dengan ramah.</text>
        <text x="12" y="74" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Inisiatif membukakan pintu mobil.</text>
        <text x="12" y="94" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Membantu angkat koper/barang</text>
        <text x="20" y="108" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">pelanggan ke bagasi.</text>
        <text x="12" y="132" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#34D399">✓ 3S: Senyum, Salam, Sapa</text>
      </g>

      <!-- 2. Menanyakan Tujuan & Rute -->
      <g transform="translate(285, 80)">
        <rect width="225" height="160" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="225" height="32" rx="10" fill="#3B82F6"/>
        <rect x="0" y="18" width="225" height="14" fill="#3B82F6"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">2. KONFIRMASI TUJUAN &amp; RUTE</text>
        <text x="12" y="54" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Menanyakan tujuan pengantaran.</text>
        <text x="12" y="74" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Memastikan opsi rute yang dilalui.</text>
        <text x="12" y="94" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Kuasai jalan protokol, kantor,</text>
        <text x="20" y="108" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">gedung pemerintah &amp; bandara.</text>
        <text x="12" y="132" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#60A5FA">✓ Navigasi Cerdas &amp; Tepat Waktu</text>
      </g>

      <!-- 3. Radio & Suhu AC -->
      <g transform="translate(530, 80)">
        <rect width="230" height="160" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="230" height="32" rx="10" fill="#F59E0B"/>
        <rect x="0" y="18" width="230" height="14" fill="#F59E0B"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#0F172A">3. KENYAMANAN SUHU AC &amp; AUDIO</text>
        <text x="12" y="54" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Kecilkan / matikan radio saat</text>
        <text x="20" y="68" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">customer menerima telepon.</text>
        <text x="12" y="90" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Sesuaikan temperatur suhu AC</text>
        <text x="20" y="104" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">sesuai preferensi penumpang.</text>
        <text x="12" y="132" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#FBBF24">✓ Kabin Tenang &amp; Sejuk</text>
      </g>

      <!-- 4. Jaga Rahasia Customer -->
      <g transform="translate(40, 255)">
        <rect width="225" height="165" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="225" height="32" rx="10" fill="#8B5CF6"/>
        <rect x="0" y="18" width="225" height="14" fill="#8B5CF6"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">4. MENJAGA RAHASIA PELANGGAN</text>
        <text x="12" y="54" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Menjaga kepercayaan pelanggan.</text>
        <text x="12" y="74" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• DILARANG membocorkan</text>
        <text x="20" y="88" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">percakapan telepon/rapat kabin.</text>
        <text x="12" y="110" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Menjaga privasi dokumen &amp; barang.</text>
        <text x="12" y="136" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#C4B5FD">✓ Integritas &amp; Kerahasiaan 100%</text>
      </g>

      <!-- 5. Dengarkan & Tidak Banyak Bicara -->
      <g transform="translate(285, 255)">
        <rect width="225" height="165" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="225" height="32" rx="10" fill="#EC4899"/>
        <rect x="0" y="18" width="225" height="14" fill="#EC4899"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">5. DENGARKAN &amp; BICARA SEPERLUNYA</text>
        <text x="12" y="54" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Menjaga kenyamanan pelanggan.</text>
        <text x="12" y="74" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Tidak banyak bicara / sok akrab.</text>
        <text x="12" y="94" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Dengarkan dengan seksama &amp;</text>
        <text x="20" y="108" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">TIDAK menyela customer.</text>
        <text x="12" y="136" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#F472B6">✓ Santun &amp; Hormat</text>
      </g>

      <!-- 6. Proaktif Membantu -->
      <g transform="translate(530, 255)">
        <rect width="230" height="165" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="230" height="32" rx="10" fill="#06B6D4"/>
        <rect x="0" y="18" width="230" height="14" fill="#06B6D4"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">6. PROAKTIF DALAM SEGALA SITUASI</text>
        <text x="12" y="54" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Sikap proaktif melayani pelanggan.</text>
        <text x="12" y="74" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Inisiatif membantu walaupun</text>
        <text x="20" y="88" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">tidak diminta (payung saat hujan, dll).</text>
        <text x="12" y="110" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Tanggap kondisi darurat jalan.</text>
        <text x="12" y="136" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#22D3EE">✓ Pelayanan Bintang Lima</text>
      </g>
    </svg>
  `)}`,

  // 13. Passenger BAB IV & V - Setelah Melayani & Penjemputan di Bandara
  passengerBab4Dan5Airport: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#0F172A"/>
      <rect x="0" y="0" width="800" height="8" fill="#F59E0B"/>

      <!-- Header -->
      <g transform="translate(40, 24)">
        <text x="0" y="20" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">BAB IV &amp; V : SETELAH MELAYANI &amp; STANDARISASI PENJEMPUTAN DI BANDARA</text>
        <text x="0" y="42" font-family="system-ui, sans-serif" font-size="12" fill="#94A3B8">Smart Driver PT Duta Mitra Solusindo • Penjemputan Tamu VIP / Karyawan di Airport</text>
      </g>

      <!-- Split 2 Columns: Left = BAB IV (Setelah Melayani), Right = BAB V (Bandara) -->
      <!-- Left: BAB IV -->
      <g transform="translate(40, 80)">
        <rect width="335" height="340" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
        <rect x="0" y="0" width="335" height="38" rx="12" fill="#EC4899"/>
        <rect x="0" y="24" width="335" height="14" fill="#EC4899"/>
        <text x="14" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">BAB IV - SIKAP SETELAH MELAYANI</text>

        <!-- 3 Items -->
        <g transform="translate(16, 52)">
          <!-- 1 -->
          <rect width="303" height="74" rx="8" fill="#0F172A"/>
          <text x="12" y="24" font-family="system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#F472B6">1. Menolak Tip dengan Sopan</text>
          <text x="12" y="44" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">Menolak dengan sopan pemberian uang tip</text>
          <text x="12" y="60" font-family="system-ui, sans-serif" font-size="10" fill="#94A3B8">karena tugas telah menjadi bagian komitmen ASSA.</text>

          <!-- 2 -->
          <rect y="84" width="303" height="74" rx="8" fill="#0F172A"/>
          <text x="12" y="108" font-family="system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#F472B6">2. Membukakan Pintu Mobil</text>
          <text x="12" y="128" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">Pengemudi selalu berinisiatif turun dan</text>
          <text x="12" y="144" font-family="system-ui, sans-serif" font-size="10" fill="#94A3B8">membukakan pintu serta menurunkan barang bawaan.</text>

          <!-- 3 -->
          <rect y="168" width="303" height="96" rx="8" fill="#0F172A"/>
          <text x="12" y="192" font-family="system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#F472B6">3. Berjabat Tangan &amp; Terima Kasih</text>
          <text x="12" y="212" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">Berjabat tangan dengan sopan dan selalu</text>
          <text x="12" y="228" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">mengucapkan “Terima Kasih”</text>
          <text x="12" y="246" font-family="system-ui, sans-serif" font-size="10" fill="#94A3B8">pada saat selesai melayani pelanggan.</text>
        </g>
      </g>

      <!-- Right: BAB V Airport -->
      <g transform="translate(400, 80)">
        <rect width="360" height="340" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
        <rect x="0" y="0" width="360" height="38" rx="12" fill="#0284C7"/>
        <rect x="0" y="24" width="360" height="14" fill="#0284C7"/>
        <text x="14" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">BAB V - STANDARISASI PENJEMPUTAN BANDARA</text>

        <g transform="translate(16, 52)">
          <!-- Visual Paging Board ASSA -->
          <g transform="translate(180, 8)">
            <rect width="130" height="80" rx="6" fill="#F8FAFC" stroke="#0284C7" stroke-width="2"/>
            <text x="12" y="22" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#1E293B">assa</text>
            <text x="12" y="44" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#0284C7">Ibu / Bpk Ribka</text>
            <text x="12" y="62" font-family="system-ui, sans-serif" font-size="8" fill="#64748B">PT Astra Sedaya</text>
            <line x1="65" y1="80" x2="65" y2="120" stroke="#94A3B8" stroke-width="4"/>
          </g>

          <text x="0" y="18" font-family="system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#38BDF8">1. Konfirmasi Jadwal Penerbangan</text>
          <text x="0" y="36" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Konfirmasi jadwal kedatangan tamu.</text>
          <text x="0" y="52" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Cek jadwal aktual di layar monitor bandara.</text>
          <text x="0" y="68" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Standby di area kedatangan yang mudah dilihat.</text>

          <text x="0" y="105" font-family="system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#38BDF8">2. Membawa Papan Petunjuk (Paging Board)</text>
          <text x="0" y="123" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Membawa papan petunjuk nama resmi ASSA.</text>
          <text x="0" y="139" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Pegang papan setinggi dada menghadap pintu keluar.</text>

          <text x="0" y="175" font-family="system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#38BDF8">3. Sambut Tamu &amp; Ambil Mobil di Parkir</text>
          <text x="0" y="193" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Perkenalkan diri dengan ramah dan sopan.</text>
          <text x="0" y="209" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Tawarkan bantuan &amp; bawakan koper/barang bawaan.</text>
          <text x="0" y="225" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">• Sarankan tamu menunggu di tempat teduh/nyaman,</text>
          <text x="10" y="239" font-family="system-ui, sans-serif" font-size="10.5" fill="#CBD5E1">lalu driver segera mengambil mobil di tempat parkir.</text>
          <text x="0" y="262" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#38BDF8">✓ Aman, Cepat, Tidak Menumpuk di Pick-Up Zone</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 14. Passenger BAB VI - Defensive Driving & 3-Second Rule
  passengerBab6DefensiveDriving: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#0F172A"/>
      <rect x="0" y="0" width="800" height="8" fill="#F59E0B"/>

      <!-- Header -->
      <g transform="translate(40, 24)">
        <rect width="100" height="28" rx="6" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="12" y="19" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#FBBF24">BAB VI</text>
        <text x="115" y="20" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">DEFENSIVE DRIVING : MENGEMUDI AMAN DAN NYAMAN</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" fill="#94A3B8">Formula SEE-EVALUATE-EXECUTE &amp; Aturan Jarak Iring 3 Detik (Three Second Rule)</text>
      </g>

      <!-- 2 Columns -->
      <!-- Left: Definisi & Formula SEE -->
      <g transform="translate(40, 80)">
        <rect width="335" height="340" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
        <rect x="0" y="0" width="335" height="36" rx="12" fill="#3B82F6"/>
        <rect x="0" y="22" width="335" height="14" fill="#3B82F6"/>
        <text x="14" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">FORMULA DEFENSIVE DRIVING</text>

        <g transform="translate(16, 50)">
          <text x="0" y="14" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#60A5FA">Definisi:</text>
          <text x="0" y="32" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">Perilaku mengemudi yang mampu mengidentifikasi,</text>
          <text x="0" y="46" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">mengantisipasi, dan menghindari potensi bahaya.</text>

          <text x="0" y="72" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#60A5FA">3 Tujuan Utama:</text>
          <text x="0" y="90" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">a. Tidak menjadi penyebab kecelakaan</text>
          <text x="0" y="106" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">b. Tidak terlibat dalam kecelakaan</text>
          <text x="0" y="122" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">c. Tidak menjadi pemicu kecelakaan</text>

          <!-- 3 Formula Steps -->
          <g transform="translate(0, 140)">
            <rect width="303" height="40" rx="6" fill="#0F172A" stroke="#3B82F6"/>
            <text x="10" y="18" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#60A5FA">1. SEE (Melihat)</text>
            <text x="10" y="32" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">Melihat potensi adanya bahaya di jalan.</text>

            <rect y="46" width="303" height="40" rx="6" fill="#0F172A" stroke="#F59E0B"/>
            <text x="10" y="64" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FBBF24">2. EVALUATE (Berpikir)</text>
            <text x="10" y="78" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">Berpikir cara mencegah &amp; mengambil keputusan.</text>

            <rect y="92" width="303" height="40" rx="6" fill="#0F172A" stroke="#10B981"/>
            <text x="10" y="110" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#34D399">3. EXECUTE (Bertindak)</text>
            <text x="10" y="124" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">Bertindak tepat waktu dengan aman.</text>
          </g>
        </g>
      </g>

      <!-- Right: Three Second Rule Simulation -->
      <g transform="translate(400, 80)">
        <rect width="360" height="340" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
        <rect x="0" y="0" width="360" height="36" rx="12" fill="#E11D48"/>
        <rect x="0" y="22" width="360" height="14" fill="#E11D48"/>
        <text x="14" y="24" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#FFFFFF">ATURAN JARAK IRING 3 DETIK (3-SECOND RULE)</text>

        <!-- Road Simulation Graphic (Page 9) -->
        <g transform="translate(20, 50)">
          <!-- Perspective Road -->
          <polygon points="10,120 120,20 200,20 310,120" fill="#334155"/>
          <line x1="160" y1="20" x2="160" y2="120" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 6"/>

          <!-- Front Car (Blue) -->
          <rect x="175" y="30" width="32" height="18" rx="4" fill="#38BDF8"/>
          <!-- Static Object (Lamp Post) -->
          <line x1="220" y1="20" x2="220" y2="55" stroke="#94A3B8" stroke-width="3"/>
          <circle cx="220" cy="20" r="5" fill="#FDE68A"/>

          <!-- Safe Distance Arrow -->
          <line x1="110" y1="85" x2="210" y2="85" stroke="#EF4444" stroke-width="3"/>
          <rect x="125" y="72" width="70" height="24" rx="4" fill="#EF4444"/>
          <text x="135" y="88" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">3 DETIK</text>

          <!-- Rear Car (Red ASSA) -->
          <rect x="75" y="85" width="48" height="26" rx="5" fill="#E11D48"/>
          <rect x="85" y="90" width="28" height="10" fill="#CBD5E1"/>
        </g>

        <!-- Explanation text -->
        <g transform="translate(16, 190)">
          <text x="0" y="14" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FDA4AF">Cara Menghitung:</text>
          <text x="0" y="32" font-family="system-ui, sans-serif" font-size="10.5" fill="#E2E8F0">Saat mobil depan lewati tiang/pohon, ucapkan:</text>
          <text x="0" y="50" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">"Seribu dan satu, Seribu dan dua, Seribu dan tiga"</text>
          <text x="0" y="70" font-family="system-ui, sans-serif" font-size="10" fill="#CBD5E1">Jika mobil Anda tiba setelah selesai berhitung = AMAN.</text>
          
          <rect y="84" width="328" height="46" rx="6" fill="#0F172A" stroke="#EF4444"/>
          <text x="10" y="102" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#FCA5A5">Kondisi Khusus (Aturan 5 Detik):</text>
          <text x="10" y="118" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">Gunakan jarak 5 detik saat cuaca hujan, jalan licin, atau gelap!</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 15. Passenger BAB VI Lanjutan - Tips Mendahului, Parkir, Tanjakan, Turunan & Blindspot
  passengerBab6MendahuluiDanParkir: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#0F172A"/>
      <rect x="0" y="0" width="800" height="8" fill="#10B981"/>

      <!-- Header -->
      <g transform="translate(40, 24)">
        <text x="0" y="20" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">BAB VI (LANJUTAN) : TIPS MENDAHULUI, PARKIR, MEDAN &amp; BLINDSPOT</text>
        <text x="0" y="42" font-family="system-ui, sans-serif" font-size="12" fill="#94A3B8">Buku Panduan Pengemudi ASSA Rent • Pengendalian Aman di Segala Situasi</text>
      </g>

      <!-- 4 Bento Cards -->
      <!-- 1. Tips Mendahului -->
      <g transform="translate(40, 75)">
        <rect width="345" height="165" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="345" height="32" rx="10" fill="#0284C7"/>
        <rect x="0" y="18" width="345" height="14" fill="#0284C7"/>
        <text x="12" y="22" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#FFFFFF">1. LANGKAH MENDAHULUI AMAN</text>
        <text x="12" y="52" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Pastikan kondisi aman &amp; Anda mampu mendahului.</text>
        <text x="12" y="70" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Cek kendaraan arah depan, belakang, dan blindspot.</text>
        <text x="12" y="88" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Isyarat sign kanan (+ klakson bila perlu) &amp; tambah gas.</text>
        <text x="12" y="106" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Setelah mendahului berjarak aman, beri isyarat sign kiri.</text>
        <text x="12" y="124" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Matikan sign &amp; kembali ke lajur semula secara halus.</text>
        <text x="12" y="148" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#38BDF8">✓ Dilarang mendahului di tikungan atau tanjakan curam!</text>
      </g>

      <!-- 2. Tips Berhenti & Parkir -->
      <g transform="translate(415, 75)">
        <rect width="345" height="165" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="345" height="32" rx="10" fill="#F59E0B"/>
        <rect x="0" y="18" width="345" height="14" fill="#F59E0B"/>
        <text x="12" y="22" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#0F172A">2. JARAK PARKIR &amp; LARANGAN AC</text>
        <text x="12" y="52" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Jarak parkir diagonal/vertikal: <tspan fill="#FBBF24" font-weight="bold">Selebar daun pintu + 1 jengkal</tspan>.</text>
        <text x="12" y="70" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Jarak parkir paralel: <tspan fill="#FBBF24" font-weight="bold">3/4 panjang kendaraan</tspan>.</text>
        <text x="12" y="88" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Selalu tarik rem tangan saat kendaraan berhenti.</text>
        <text x="12" y="108" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#EF4444">⛔ DILARANG TIDUR &amp; MENYALAKAN AC SAAT PARKIR!</text>
        <text x="12" y="124" font-family="system-ui, sans-serif" font-size="9" fill="#FDA4AF">(Bahaya keracunan gas monoksida fatal).</text>
        <text x="12" y="146" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#EF4444">⛔ DILARANG MEROKOK DI DALAM KENDARAAN.</text>
      </g>

      <!-- 3. Tips Tanjakan & Turunan -->
      <g transform="translate(40, 255)">
        <rect width="345" height="165" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="345" height="32" rx="10" fill="#10B981"/>
        <rect x="0" y="18" width="345" height="14" fill="#10B981"/>
        <text x="12" y="22" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#FFFFFF">3. TIPS TANJAKAN &amp; TURUNAN</text>
        <text x="12" y="52" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Tanjakan: Gunakan gigi sesuai medan, hindari engine knocking.</text>
        <text x="12" y="70" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Waspada kendaraan berlawanan saat mencapai puncak.</text>
        <text x="12" y="90" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#EF4444">• DILARANG GIGI NETRAL (N) DI JALAN TURUNAN!</text>
        <text x="12" y="108" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Gunakan engine brake &amp; posisikan kaki siaga di pedal rem.</text>
        <text x="12" y="126" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Waspada laju mobil terlalu cepat di turunan panjang.</text>
      </g>

      <!-- 4. Blindspot & Bahaya Mengantuk -->
      <g transform="translate(415, 255)">
        <rect width="345" height="165" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="345" height="32" rx="10" fill="#8B5CF6"/>
        <rect x="0" y="18" width="345" height="14" fill="#8B5CF6"/>
        <text x="12" y="22" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#FFFFFF">4. BLINDSPOT &amp; BAHAYA MENGANTUK</text>
        <text x="12" y="52" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Periksa kaca spion setiap 5-10 detik untuk minimalkan blindspot.</text>
        <text x="12" y="70" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• Jangan mundur kecuali perlu, tengok ke belakang atau minta pandu.</text>
        <text x="12" y="90" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#FBBF24">• Lengah 1 detik pd 40 km/jam = meluncur 11 meter tanpa sadar!</text>
        <text x="12" y="108" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">• Tanda mengantuk: sering berkedip, menguap, melenceng jalur.</text>
        <text x="12" y="126" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#EF4444">• WAJIB ISTIRAHAT jika mengantuk. Dilarang minum alkohol.</text>
      </g>
    </svg>
  `)}`,

  // 16. Passenger BAB VII - Disiplin UULAJ No. 22/2009 & Rambu Lalu Lintas
  passengerBab7UulajRambu: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#0F172A"/>
      <rect x="0" y="0" width="800" height="8" fill="#F59E0B"/>

      <!-- Header -->
      <g transform="translate(40, 24)">
        <rect width="100" height="28" rx="6" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="12" y="19" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#FBBF24">BAB VII</text>
        <text x="115" y="20" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">DISIPLIN &amp; ETIKA BERLALU LINTAS (UULAJ NO. 22/2009)</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" fill="#94A3B8">Standar Rambu KM 17/1991, Marka Jalan, Isyarat Polisi, &amp; 7 Urutan Kendaraan Utama</text>
      </g>

      <!-- 4 Traffic Sign Types Grid -->
      <!-- 1. Peringatan (Kuning) -->
      <g transform="translate(40, 80)">
        <rect width="165" height="200" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="165" height="32" rx="10" fill="#F59E0B"/>
        <rect x="0" y="18" width="165" height="14" fill="#F59E0B"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="10.5" font-weight="900" fill="#0F172A">1. RAMBU PERINGATAN</text>
        
        <!-- Yellow Diamond Icons -->
        <g transform="translate(25, 42)">
          <polygon points="25,5 45,25 25,45 5,25" fill="#FBBF24" stroke="#000000" stroke-width="2"/>
          <text x="20" y="30" font-family="system-ui, sans-serif" font-size="14" font-weight="900">⮵</text>
          
          <polygon points="85,5 105,25 85,45 65,25" fill="#FBBF24" stroke="#000000" stroke-width="2"/>
          <text x="80" y="30" font-family="system-ui, sans-serif" font-size="14" font-weight="900">⮶</text>
        </g>
        <text x="10" y="106" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#FBBF24">Dasar: Kuning</text>
        <text x="10" y="122" font-family="system-ui, sans-serif" font-size="9" fill="#CBD5E1">Menyatakan peringatan bahaya atau tempat berbahaya (tikungan, turunan, licin).</text>
      </g>

      <!-- 2. Larangan (Merah) -->
      <g transform="translate(225, 80)">
        <rect width="165" height="200" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="165" height="32" rx="10" fill="#EF4444"/>
        <rect x="0" y="18" width="165" height="14" fill="#EF4444"/>
        <text x="12" y="22" font-family="system-ui, sans-serif" font-size="10.5" font-weight="900" fill="#FFFFFF">2. RAMBU LARANGAN</text>
        
        <!-- Red Circle Icons -->
        <g transform="translate(25, 42)">
          <circle cx="25" cy="25" r="20" fill="#EF4444"/>
          <rect x="12" y="22" width="26" height="6" fill="#FFFFFF"/>
          
          <circle cx="85" cy="25" r="20" fill="#EF4444"/>
          <circle cx="85" cy="25" r="14" fill="#FFFFFF"/>
          <text x="80" y="31" font-family="system-ui, sans-serif" font-size="16" font-weight="900" fill="#EF4444">S</text>
          <line x1="72" y1="12" x2="98" y2="38" stroke="#EF4444" stroke-width="3"/>
        </g>
        <text x="10" y="106" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#F87171">Dasar: Merah / Putih</text>
        <text x="10" y="122" font-family="system-ui, sans-serif" font-size="9" fill="#CBD5E1">Menyatakan perbuatan yang dilarang (Stop, Dilarang Parkir/Stop, Dilarang Masuk).</text>
      </g>

      <!-- 3. Perintah (Biru) -->
      <g transform="translate(410, 80)">
        <rect width="165" height="200" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="165" height="32" rx="10" fill="#3B82F6"/>
        <rect x="0" y="18" width="165" height="14" fill="#3B82F6"/>
        <text x="14" y="22" font-family="system-ui, sans-serif" font-size="10.5" font-weight="900" fill="#FFFFFF">3. RAMBU PERINTAH</text>
        
        <!-- Blue Circle Icons -->
        <g transform="translate(25, 42)">
          <circle cx="25" cy="25" r="20" fill="#3B82F6"/>
          <polygon points="25,12 35,26 28,26 28,38 22,38 22,26 15,26" fill="#FFFFFF"/>
          
          <circle cx="85" cy="25" r="20" fill="#3B82F6"/>
          <polygon points="98,25 84,15 84,22 72,22 72,28 84,28 84,35" fill="#FFFFFF"/>
        </g>
        <text x="10" y="106" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#60A5FA">Dasar: Biru</text>
        <text x="10" y="122" font-family="system-ui, sans-serif" font-size="9" fill="#CBD5E1">Menyatakan perintah wajib dilakukan pemakai jalan (Wajib lurus, belok kiri/kanan).</text>
      </g>

      <!-- 4. Petunjuk (Hijau/Cokelat) -->
      <g transform="translate(595, 80)">
        <rect width="165" height="200" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="165" height="32" rx="10" fill="#10B981"/>
        <rect x="0" y="18" width="165" height="14" fill="#10B981"/>
        <text x="14" y="22" font-family="system-ui, sans-serif" font-size="10.5" font-weight="900" fill="#FFFFFF">4. RAMBU PETUNJUK</text>
        
        <!-- Green Direction Board -->
        <g transform="translate(15, 42)">
          <rect width="135" height="45" rx="4" fill="#047857" stroke="#FFFFFF" stroke-width="1.5"/>
          <text x="10" y="22" font-family="system-ui, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF">BANDARA SOETTA ⮞</text>
          <text x="10" y="36" font-family="system-ui, sans-serif" font-size="8.5" fill="#A7F3D0">Tol Prof. Sedyatmo 2 Km</text>
        </g>
        <text x="10" y="106" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#34D399">Dasar: Hijau/Cokelat/Biru</text>
        <text x="10" y="122" font-family="system-ui, sans-serif" font-size="9" fill="#CBD5E1">Petunjuk jurusan kota, tempat wisata, fasilitas SPBU, rumah sakit.</text>
      </g>

      <!-- Bottom Bar: Isyarat Polisi & 7 Kendaraan Prioritas -->
      <g transform="translate(40, 295)">
        <rect width="720" height="125" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        
        <!-- Isyarat Polisi -->
        <g transform="translate(16, 12)">
          <text x="0" y="14" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">Isyarat Peluit Polisi:</text>
          <text x="0" y="32" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• 1x Tiupan Panjang = <tspan fill="#EF4444" font-weight="bold">BERHENTI</tspan></text>
          <text x="0" y="48" font-family="system-ui, sans-serif" font-size="10" fill="#E2E8F0">• 2x Tiupan Pendek = <tspan fill="#10B981" font-weight="bold">JALAN</tspan></text>
          <text x="0" y="70" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#60A5FA">Marka Jalan:</text>
          <text x="0" y="86" font-family="system-ui, sans-serif" font-size="9" fill="#CBD5E1">Garis utuh = Dilarang melintas; Garis putus-putus = Boleh mendahului.</text>
        </g>

        <line x1="330" y1="12" x2="330" y2="115" stroke="#334155" stroke-width="2"/>

        <!-- 7 Prioritas Kendaraan -->
        <g transform="translate(350, 12)">
          <text x="0" y="14" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">Urutan 7 Kendaraan Yang Wajib Didahulukan (UULAJ):</text>
          <text x="0" y="32" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">1. Mobil Pemadam Kebakaran bertugas</text>
          <text x="0" y="48" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">2. Ambulans membawa pasien</text>
          <text x="0" y="64" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">3. Kendaraan pertolongan kecelakaan</text>
          <text x="0" y="80" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">4. Kendaraan Kepala / Tamu Negara</text>
          <text x="180" y="32" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">5. Iring-iringan jenazah</text>
          <text x="180" y="48" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">6. Konvoi penyandang disabilitas</text>
          <text x="180" y="64" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">7. Kendaraan angkutan khusus</text>
        </g>
      </g>
    </svg>
  `)}`,

  // 17. Passenger BAB VIII - Form & Dokumen Operasional
  passengerBab8Dokumen: `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
      <rect width="800" height="450" fill="#0F172A"/>
      <rect x="0" y="0" width="800" height="8" fill="#F59E0B"/>

      <!-- Header -->
      <g transform="translate(40, 24)">
        <rect width="100" height="28" rx="6" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="12" y="19" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#FBBF24">BAB VIII</text>
        <text x="115" y="20" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">FORM DAN KELENGKAPAN DOKUMEN SELAMA BERTUGAS</text>
        <text x="0" y="44" font-family="system-ui, sans-serif" font-size="12" fill="#94A3B8">Administrasi Driver ASSA: Form WSF, BASTK, Kartu Service Kuning &amp; Surat Pernyataan</text>
      </g>

      <!-- 4 Documents Panels -->
      <!-- 1. WSF (Working Schedule Form) -->
      <g transform="translate(40, 80)">
        <rect width="165" height="340" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="165" height="34" rx="10" fill="#3B82F6"/>
        <rect x="0" y="20" width="165" height="14" fill="#3B82F6"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">1. FORM WSF</text>

        <g transform="translate(10, 48)">
          <rect width="145" height="90" fill="#0F172A" stroke="#475569"/>
          <line x1="0" y1="20" x2="145" y2="20" stroke="#475569" stroke-width="1.5"/>
          <line x1="30" y1="0" x2="30" y2="90" stroke="#475569"/>
          <line x1="90" y1="0" x2="90" y2="90" stroke="#475569"/>
          <text x="4" y="14" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#94A3B8">Tgl</text>
          <text x="35" y="14" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#94A3B8">Jam Tugas</text>
          <text x="95" y="14" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#94A3B8">TTD User</text>
        </g>
        <text x="10" y="160" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#60A5FA">Ketentuan WSF:</text>
        <text x="10" y="178" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Diisi setiap hari dinas</text>
        <text x="10" y="196" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Wajib ditandatangani</text>
        <text x="18" y="210" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">oleh user/pelanggan</text>
        <text x="10" y="230" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#FBBF24">• Kirim ke Codriver</text>
        <text x="18" y="244" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">sebelum tgl 5 tiap bulan</text>
      </g>

      <!-- 2. BASTK -->
      <g transform="translate(225, 80)">
        <rect width="165" height="340" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="165" height="34" rx="10" fill="#10B981"/>
        <rect x="0" y="20" width="165" height="14" fill="#10B981"/>
        <text x="12" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">2. FORM BASTK</text>

        <g transform="translate(10, 48)">
          <rect width="145" height="90" fill="#0F172A" stroke="#475569"/>
          <!-- Car Silhouette for BASTK Inspection -->
          <rect x="40" y="20" width="65" height="28" rx="6" fill="#334155"/>
          <text x="18" y="68" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" fill="#94A3B8">Inspeksi Serah Terima Unit</text>
        </g>
        <text x="10" y="160" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#34D399">Ketentuan BASTK:</text>
        <text x="10" y="178" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Diisi saat serah terima</text>
        <text x="18" y="192" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">unit mobil penumpang</text>
        <text x="10" y="212" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Catat KM, BBM &amp; tool</text>
        <text x="10" y="230" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Dokumentasikan baret</text>
      </g>

      <!-- 3. Kartu Service Kuning -->
      <g transform="translate(410, 80)">
        <rect width="165" height="340" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="165" height="34" rx="10" fill="#F59E0B"/>
        <rect x="0" y="20" width="165" height="14" fill="#F59E0B"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#0F172A">3. KARTU SERVICE</text>

        <!-- Yellow Car Hanging Tag (Page 21) -->
        <g transform="translate(15, 52)">
          <path d="M10 25 Q20 5 45 5 L90 5 Q115 5 125 25 L135 35 Q135 50 120 50 L15 50 Q0 50 0 35 Z" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
          <text x="35" y="25" font-family="system-ui, sans-serif" font-size="9" font-weight="900" fill="#1E293B">assa</text>
          <text x="25" y="38" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#1E293B">Kartu Service</text>
          <text x="20" y="47" font-family="system-ui, sans-serif" font-size="7" font-weight="800" fill="#B45309">1500 - 369</text>
        </g>
        <text x="10" y="160" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#FBBF24">Service Berkala:</text>
        <text x="10" y="178" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Cek KM ganti oli &amp; rem</text>
        <text x="10" y="196" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Lapor bengkel resmi</text>
        <text x="10" y="214" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Hubungi Solution Center</text>
        <text x="18" y="228" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#FBBF24">ASSA 1500-369</text>
      </g>

      <!-- 4. Pelaporan Insiden & TTD Pernyataan -->
      <g transform="translate(595, 80)">
        <rect width="165" height="340" rx="10" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
        <rect x="0" y="0" width="165" height="34" rx="10" fill="#8B5CF6"/>
        <rect x="0" y="20" width="165" height="14" fill="#8B5CF6"/>
        <text x="10" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">4. TTD PERNYATAAN</text>

        <g transform="translate(10, 48)">
          <rect width="145" height="90" rx="6" fill="#0F172A" stroke="#8B5CF6"/>
          <text x="12" y="28" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#C4B5FD">SURAT PERNYATAAN</text>
          <line x1="12" y1="40" x2="130" y2="40" stroke="#475569"/>
          <line x1="12" y1="52" x2="130" y2="52" stroke="#475569"/>
          <!-- Signature stamp -->
          <path d="M40 75 Q60 55 80 75 T110 70" stroke="#38BDF8" stroke-width="2" fill="none"/>
        </g>
        <text x="10" y="160" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#C4B5FD">Langkah Akhir:</text>
        <text x="10" y="178" font-family="system-ui, sans-serif" font-size="9.5" fill="#E2E8F0">• Pelaporan insiden / trouble</text>
        <text x="18" y="192" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">maksimal 1x24 jam</text>
        <text x="10" y="212" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#34D399">• Bubuhkan Tanda Tangan</text>
        <text x="18" y="226" font-family="system-ui, sans-serif" font-size="9.5" fill="#CBD5E1">Digital pada halaman akhir</text>
        <text x="10" y="246" font-family="system-ui, sans-serif" font-size="9" fill="#94A3B8">• Terkirim ke HRD HO</text>
      </g>
    </svg>
  `)}`,
};
