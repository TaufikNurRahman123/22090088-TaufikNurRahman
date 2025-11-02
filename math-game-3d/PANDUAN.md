# 📖 Panduan Lengkap Game Edukasi Matematika 3D

## 🎯 Untuk Pengguna (Siswa & Guru)

### Cara Menggunakan Aplikasi

#### 1. Halaman Utama (Landing Page)
- Buka aplikasi di browser
- Anda akan melihat animasi 3D angka-angka yang melayang
- Baca informasi tentang game
- Klik tombol **"Mulai Bermain"** untuk ke Dashboard
- Atau klik **"Tentang Game"** untuk informasi lebih detail

#### 2. Dashboard Siswa
**Melihat Statistik:**
- **Total Skor**: Akumulasi poin dari semua game
- **Akurasi**: Persentase jawaban benar
- **Game Dimainkan**: Jumlah sesi game yang telah diselesaikan
- **Streak Hari**: Berapa hari berturut-turut bermain

**Memahami Fuzzy Logic:**
- Lihat panel "Sistem Penilaian Fuzzy Logic"
- Tiga bar menunjukkan distribusi kemampuan:
  - 🌟 **Mudah** (Hijau): Soal yang mudah untuk Anda
  - ⚡ **Menengah** (Kuning): Soal dengan tingkat sedang
  - 🔥 **Sulit** (Merah): Soal yang menantang
- Sistem akan merekomendasikan level berikutnya

**Melihat Progress:**
- Chart menampilkan performa 7 hari terakhir
- Hari ini ditandai dengan warna ungu
- Semakin tinggi bar, semakin baik performa

**Achievement:**
- Lihat badge yang sudah didapat
- Badge terkunci akan terbuka seiring progress

#### 3. Bermain Game

**Memulai Game:**
1. Dari Dashboard, klik tombol **"Mulai Game"**
2. Baca instruksi di layar
3. Klik **"Mulai Game!"** untuk memulai

**Selama Bermain:**
1. **Lihat Soal 3D**: 
   - Angka pertama di sphere biru (kiri)
   - Operator di cube ungu (tengah)
   - Angka kedua di sphere pink (kanan)
   - Tanda tanya di bawah menunggu jawaban Anda

2. **Masukkan Jawaban**:
   - Gunakan number pad di layar
   - Atau ketik langsung dari keyboard
   - Tekan **C** untuk clear
   - Tekan **←** untuk backspace

3. **Kirim Jawaban**:
   - Klik tombol **"Kirim Jawaban"**
   - Atau tekan **Enter** di keyboard

4. **Lihat Feedback**:
   - ✓ Hijau = Benar (skor bertambah)
   - ✗ Merah = Salah (streak reset)

5. **Perhatikan Timer**:
   - Anda punya 60 detik
   - Jawab sebanyak mungkin soal

**Tips Bermain:**
- Jawab dengan cepat untuk mendapat lebih banyak soal
- Jawaban benar berturut-turut = streak bonus!
- Setiap streak menambah +2 poin bonus
- Fokus pada akurasi, bukan hanya kecepatan

**Setelah Game Selesai:**
1. Lihat skor akhir Anda
2. Cek statistik:
   - Berapa soal dijawab
   - Berapa persen akurasi
3. Pilih:
   - **"Main Lagi"** untuk bermain lagi
   - **"Dashboard"** untuk kembali ke dashboard

---

## 💻 Untuk Developer

### Setup Development Environment

#### Prerequisites
```bash
Node.js: v18.0.0 atau lebih tinggi
npm: v9.0.0 atau lebih tinggi
```

#### Instalasi
```bash
# 1. Masuk ke folder project
cd math-game-3d

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Buka browser
# http://localhost:3000
```

#### Build untuk Production
```bash
# Build aplikasi
npm run build

# Jalankan production server
npm start
```

#### Linting & Type Checking
```bash
# Run ESLint
npm run lint

# Type checking (otomatis saat build)
```

### Struktur Kode

#### Pages (app/)
- `page.tsx` - Landing page dengan 3D animation
- `dashboard/page.tsx` - Dashboard dengan stats & fuzzy logic
- `game/page.tsx` - Game interface dengan Three.js
- `about/page.tsx` - Informasi tentang game
- `layout.tsx` - Root layout & metadata

#### Components (components/)
- `FloatingNumbers.tsx` - 3D floating numbers untuk landing
- `MathGame3D.tsx` - 3D visualization untuk game
- `GameControls.tsx` - Number pad & input controls
- `FuzzyLevelIndicator.tsx` - Visualisasi fuzzy logic
- `ProgressChart.tsx` - Bar chart progress

#### Styling
- `globals.css` - Global styles (JANGAN DIUBAH!)
- `tailwind.config.ts` - Tailwind configuration
- Inline Tailwind classes di components

### Modifikasi & Customization

#### Mengubah Warna
Edit di component yang relevan:
```tsx
// Contoh: Mengubah warna tombol
className="bg-gradient-to-r from-green-400 to-blue-500"
// Ganti dengan warna lain dari Tailwind
```

#### Mengubah Durasi Game
Edit di `app/game/page.tsx`:
```tsx
const [timeLeft, setTimeLeft] = useState(60); // Ubah 60 ke durasi lain
```

#### Mengubah Tingkat Kesulitan
Edit di `app/game/page.tsx` dalam fungsi `generateQuestion()`:
```tsx
// Untuk soal lebih mudah
let num1 = Math.floor(Math.random() * 10) + 1; // Angka 1-10

// Untuk soal lebih sulit
let num1 = Math.floor(Math.random() * 50) + 1; // Angka 1-50
```

#### Menambah Operator Baru
Edit di `app/game/page.tsx`:
```tsx
const operators = ['+', '-', '×', '÷']; // Tambahkan '÷'

// Tambahkan case di switch statement
case '÷':
  if (num2 === 0) num2 = 1; // Hindari pembagian 0
  num1 = num2 * Math.floor(Math.random() * 10); // Pastikan hasil bulat
  answer = num1 / num2;
  break;
```

#### Mengubah Fuzzy Logic Parameters
Edit di `app/dashboard/page.tsx`:
```tsx
fuzzyScore: {
  easy: 20,    // Ubah persentase
  medium: 60,  // Ubah persentase
  hard: 20     // Ubah persentase
}
```

### Troubleshooting

#### Error: Module not found
```bash
# Hapus node_modules dan install ulang
rm -rf node_modules
npm install
```

#### Error: Port 3000 already in use
```bash
# Gunakan port lain
PORT=3001 npm run dev
```

#### Error: Build failed
```bash
# Clear cache dan build ulang
rm -rf .next
npm run build
```

#### 3D tidak muncul
- Pastikan browser support WebGL
- Cek console untuk error
- Pastikan dependencies Three.js terinstall

---

## 🎓 Untuk Penelitian Skripsi

### Implementasi Fuzzy Logic

#### Input Variables
1. **Accuracy (Akurasi)**
   - Formula: `(Jawaban Benar / Total Soal) × 100`
   - Range: 0-100%

2. **Speed (Kecepatan)**
   - Formula: `Waktu Rata-rata per Soal`
   - Range: 0-60 detik

3. **Consistency (Konsistensi)**
   - Formula: `Standar Deviasi dari Waktu Jawaban`
   - Range: 0-∞

#### Membership Functions

**Accuracy:**
- Low: [0, 0, 40, 60]
- Medium: [40, 50, 60, 70]
- High: [60, 80, 100, 100]

**Speed:**
- Slow: [10, 20, 60, 60]
- Medium: [5, 10, 15, 20]
- Fast: [0, 0, 5, 10]

**Consistency:**
- Inconsistent: [5, 10, ∞, ∞]
- Moderate: [2, 3, 5, 7]
- Consistent: [0, 0, 2, 3]

#### Fuzzy Rules
```
IF Accuracy HIGH AND Speed FAST AND Consistency CONSISTENT
  THEN Level = HARD

IF Accuracy MEDIUM AND Speed MEDIUM
  THEN Level = MEDIUM

IF Accuracy LOW OR Speed SLOW OR Consistency INCONSISTENT
  THEN Level = EASY
```

#### Defuzzification
Menggunakan metode **Centroid** untuk mendapatkan nilai crisp output.

### Data Collection

#### Metrics yang Dikumpulkan
1. **Per Game Session:**
   - Total soal dijawab
   - Jawaban benar/salah
   - Waktu per soal
   - Skor akhir
   - Streak maksimal

2. **Per Siswa:**
   - Total game dimainkan
   - Akurasi keseluruhan
   - Progress harian
   - Level saat ini
   - Achievement unlocked

3. **Fuzzy Logic:**
   - Distribusi level (Easy/Medium/Hard)
   - Perubahan level over time
   - Efektivitas adaptasi

### Analisis Data

#### Visualisasi
- Progress chart (7 hari)
- Fuzzy level distribution
- Accuracy trends
- Score progression

#### Evaluasi Sistem
- Apakah siswa menunjukkan improvement?
- Apakah level adaptasi sesuai kemampuan?
- Apakah siswa engaged dengan game?
- Feedback dari siswa dan guru

---

## 📊 Metrik Keberhasilan

### Untuk Siswa
- ✅ Peningkatan skor over time
- ✅ Akurasi di atas 70%
- ✅ Konsistensi bermain (streak)
- ✅ Achievement unlocked

### Untuk Sistem
- ✅ Adaptasi level yang smooth
- ✅ Engagement rate tinggi
- ✅ Completion rate tinggi
- ✅ Positive feedback

---

## 🔧 Maintenance

### Update Dependencies
```bash
# Check outdated packages
npm outdated

# Update packages
npm update

# Update Next.js
npm install next@latest react@latest react-dom@latest
```

### Backup Data
```bash
# Backup project
tar -czf math-game-backup.tar.gz math-game-3d/

# Restore
tar -xzf math-game-backup.tar.gz
```

---

## 📞 Support

Jika ada pertanyaan atau masalah:
1. Cek dokumentasi di README.md
2. Cek FEATURES.md untuk detail fitur
3. Cek console browser untuk error
4. Hubungi developer

---

## 🎉 Selamat Menggunakan!

Semoga game ini membantu siswa belajar matematika dengan cara yang menyenangkan dan efektif! 🚀📚✨
