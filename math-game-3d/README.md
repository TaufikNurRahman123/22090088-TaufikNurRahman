# 🎮 Game Edukasi Matematika 3D dengan Fuzzy Logic

## 📚 Judul Skripsi
**Pengembangan Game Edukasi 3D Pelajaran Matematika Menggunakan Algoritma Fuzzy Logic Untuk Sistem Penilaian Dinamis Bagi Siswa Sekolah Dasar**

## 🎯 Deskripsi
Aplikasi web interaktif yang membantu siswa sekolah dasar belajar matematika dengan cara yang menyenangkan melalui visualisasi 3D dan sistem penilaian dinamis berbasis fuzzy logic.

## ✨ Fitur Utama

### 1. 🏠 Landing Page
- Hero section dengan animasi 3D angka-angka matematika yang melayang
- Informasi lengkap tentang game
- Call-to-action yang menarik

### 2. 📊 Dashboard Siswa
- **Profil Siswa**: Informasi level dan progress
- **Statistik Real-time**: 
  - Total skor
  - Tingkat akurasi
  - Jumlah game dimainkan
  - Streak harian
- **Sistem Fuzzy Logic**: Visualisasi tingkat kesulitan (Mudah, Menengah, Sulit)
- **Progress Chart**: Grafik perkembangan 7 hari terakhir
- **Achievement System**: Badge dan pencapaian

### 3. 🎮 Game Interface
- **Visualisasi 3D**: Soal matematika ditampilkan dalam bentuk objek 3D interaktif
- **Operasi Matematika**: Penjumlahan (+), Pengurangan (-), Perkalian (×)
- **Timer**: Countdown 60 detik
- **Streak Bonus**: Poin tambahan untuk jawaban benar berturut-turut
- **Feedback Visual**: Indikator benar/salah secara real-time
- **Number Pad**: Interface input yang ramah anak

### 4. 🧠 Sistem Fuzzy Logic
- Analisis performa siswa secara real-time
- Klasifikasi kemampuan: Mudah (20%), Menengah (60%), Sulit (20%)
- Penyesuaian tingkat kesulitan dinamis
- Rekomendasi level berikutnya

## 🛠️ Teknologi yang Digunakan

- **Framework**: Next.js 16 dengan TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js dengan React Three Fiber
- **3D Components**: @react-three/drei
- **Build Tool**: Turbopack

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Instalasi

1. Clone atau download project
```bash
cd math-game-3d
```

2. Install dependencies
```bash
npm install
```

3. Jalankan development server
```bash
npm run dev
```

4. Buka browser dan akses
```
http://localhost:3000
```

### Build untuk Production

```bash
npm run build
npm start
```

## 📁 Struktur Project

```
math-game-3d/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/
│   │   └── page.tsx          # Dashboard siswa
│   ├── game/
│   │   └── page.tsx          # Game interface
│   ├── about/
│   │   └── page.tsx          # Tentang game
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── FloatingNumbers.tsx   # Animasi 3D landing page
│   ├── MathGame3D.tsx        # Visualisasi 3D game
│   ├── GameControls.tsx      # Kontrol game
│   ├── FuzzyLevelIndicator.tsx  # Indikator fuzzy logic
│   └── ProgressChart.tsx     # Chart progress
├── next.config.ts            # Konfigurasi Next.js
├── tailwind.config.ts        # Konfigurasi Tailwind
└── package.json              # Dependencies
```

## 🎨 Desain UI/UX

### Color Palette
- **Primary**: Blue, Purple, Pink gradients
- **Success**: Green tones
- **Warning**: Yellow/Orange tones
- **Error**: Red tones

### Design Principles
- **Ramah Anak**: Warna cerah dan menarik
- **Responsive**: Bekerja di desktop, tablet, dan mobile
- **Interactive**: Animasi dan transisi smooth
- **Accessible**: Mudah dipahami dan digunakan

## 🧮 Cara Kerja Fuzzy Logic

1. **Input Variables**:
   - Kecepatan jawaban
   - Tingkat akurasi
   - Konsistensi performa

2. **Fuzzification**:
   - Mudah: 0-40% tingkat kesulitan
   - Menengah: 30-70% tingkat kesulitan
   - Sulit: 60-100% tingkat kesulitan

3. **Inference**:
   - Analisis pola jawaban siswa
   - Perhitungan membership function
   - Penentuan level dominan

4. **Defuzzification**:
   - Rekomendasi level berikutnya
   - Penyesuaian tingkat kesulitan soal

## 📈 Fitur Mendatang

- [ ] Multiplayer mode
- [ ] Leaderboard global
- [ ] Lebih banyak operasi matematika (pembagian, pecahan)
- [ ] Sistem login dan database
- [ ] Export laporan progress
- [ ] Customizable avatar
- [ ] Sound effects dan background music

## 👨‍💻 Developer

Taufik Nur Rahman
- NIM: 22090088
- Program Studi: [Nama Program Studi]
- Universitas: [Nama Universitas]

## 📄 Lisensi

Project ini dibuat untuk keperluan skripsi/tugas akhir.

## 🙏 Acknowledgments

- Next.js Team
- Three.js Community
- React Three Fiber Contributors
- Tailwind CSS Team

---

**Selamat Belajar Matematika! 🎓✨**
