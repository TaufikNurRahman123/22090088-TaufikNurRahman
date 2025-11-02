# 📋 Dokumentasi Fitur Lengkap

## 🎯 Halaman Landing Page

### Komponen Utama:
1. **Hero Section**
   - Judul game yang eye-catching
   - Subtitle dengan judul skripsi lengkap
   - Animasi badge dengan emoji game
   - Background gradient yang menarik

2. **Animasi 3D Background**
   - 13 objek 3D melayang (angka 1-9 dan operator +, -, ×, ÷)
   - Setiap objek memiliki warna berbeda
   - Auto-rotate dengan OrbitControls
   - Floating animation yang smooth

3. **Call-to-Action Buttons**
   - Tombol "Mulai Bermain" dengan gradient hijau-biru
   - Tombol "Tentang Game" dengan glass morphism effect
   - Hover effects dan scale animation

4. **Features Grid**
   - 3 kartu fitur utama:
     * Pembelajaran Interaktif
     * Sistem Penilaian Cerdas
     * Tracking Progress
   - Glass morphism design
   - Hover scale effect

---

## 📊 Dashboard Siswa

### 1. Welcome Card
- Avatar siswa dengan gradient background
- Nama dan level saat ini
- Tombol "Mulai Game" yang prominent

### 2. Stats Grid (4 Cards)
- **Total Skor**: Progress bar kuning
- **Akurasi**: Progress bar hijau dengan persentase
- **Game Dimainkan**: Progress bar biru
- **Streak Hari**: Progress bar orange dengan fire emoji

### 3. Fuzzy Logic Indicator
- **Visualisasi 3 Level**:
  - 🌟 Mudah (Green): 20%
  - ⚡ Menengah (Yellow): 60%
  - 🔥 Sulit (Red): 20%
- Progress bars dengan gradient
- Rekomendasi level berikutnya
- Penjelasan cara kerja fuzzy logic

### 4. Progress Chart
- Bar chart 7 hari terakhir
- Animasi smooth saat load
- Highlight hari ini dengan warna berbeda
- Persentase di setiap bar

### 5. Mini Statistics
- Soal Benar: 24
- Soal Salah: 4
- Tingkat Keberhasilan: 86%

### 6. Achievement Section
- 4 badge pencapaian:
  * 🥇 Pemula Hebat (unlocked)
  * ⭐ 10 Game Selesai (unlocked)
  * 🎯 Akurasi Tinggi (unlocked)
  * 🔒 Master Matematika (locked)

---

## 🎮 Game Interface

### 1. Game Stats Bar (Top)
- ⏱️ **Timer**: Countdown 60 detik
- ⭐ **Skor**: Real-time score update
- 🔥 **Streak**: Combo counter
- 📝 **Soal**: Jumlah soal dijawab

### 2. Visualisasi 3D
**Komponen 3D:**
- **Number 1**: Sphere biru dengan angka pertama
- **Operator**: Cube ungu dengan simbol operator
- **Number 2**: Sphere pink dengan angka kedua
- **Equals Sign**: Teks kuning "="
- **Question Mark**: Teks hijau "?" yang floating

**Animasi:**
- Setiap objek memiliki floating animation
- Auto-rotate camera
- Lighting dinamis dengan 2 point lights
- Background gradient gelap

**Feedback Visual:**
- ✓ Benar: Teks hijau muncul di atas
- ✗ Salah: Teks merah muncul di atas

### 3. Game Controls Panel

**State: Sebelum Mulai**
- Icon target besar
- Judul "Siap Bermain?"
- Deskripsi game
- Tombol "Mulai Game!" yang besar

**State: Sedang Bermain**
- Display soal dengan font besar
- Streak indicator (jika ada)
- Input field untuk jawaban
- Number pad 3x3 (angka 1-9)
- Tombol C (Clear), 0, ← (Backspace)
- Tombol "Kirim Jawaban" dengan gradient

**State: Game Selesai**
- Icon party 🎉
- "Game Selesai!"
- Skor akhir dengan font besar
- Statistik:
  * Soal Dijawab
  * Akurasi
- Tombol "Main Lagi" dan "Dashboard"

### 4. Tips Section
- Muncul saat game berlangsung
- Icon lightbulb
- Tips tentang streak bonus

---

## ℹ️ Halaman About

### 1. Main Info Card
- Icon graduation cap
- Judul game
- Judul skripsi lengkap
- Grid 2 kolom:
  * Tujuan (dengan icon 🎯)
  * Fuzzy Logic (dengan icon 🧠)

### 2. Features Section
6 kartu fitur dengan gradient background:
- 🎮 Gameplay Interaktif
- 📊 Tracking Progress
- 🏆 Sistem Reward
- ⚡ Adaptive Learning
- 🎨 Visual Menarik
- 📱 Responsive Design

### 3. How Fuzzy Logic Works
4 langkah dengan numbering:
1. Analisis Performa
2. Klasifikasi Level
3. Penyesuaian Dinamis
4. Feedback & Rekomendasi

### 4. CTA Section
- Background gradient purple-pink
- Heading ajakan
- 2 tombol:
  * "Mulai Sekarang"
  * "Kembali ke Home"

---

## 🎨 Design System

### Typography
- **Headings**: Bold, 2xl-7xl
- **Body**: Regular, sm-xl
- **Numbers**: Bold, untuk emphasis

### Spacing
- **Cards**: p-6 to p-12
- **Gaps**: gap-4 to gap-8
- **Margins**: mb-4 to mb-8

### Border Radius
- **Small**: rounded-xl (12px)
- **Medium**: rounded-2xl (16px)
- **Large**: rounded-3xl (24px)
- **Full**: rounded-full

### Shadows
- **Small**: shadow-lg
- **Medium**: shadow-xl
- **Large**: shadow-2xl

### Transitions
- **Duration**: 200ms to 500ms
- **Easing**: ease-out, ease-in-out
- **Properties**: all, transform, colors

### Hover Effects
- **Scale**: scale-105, scale-110
- **Opacity**: opacity changes
- **Background**: gradient shifts
- **Shadow**: shadow increases

---

## 🔄 User Flow

```
Landing Page
    ↓
    ├─→ Mulai Bermain → Dashboard
    │                      ↓
    │                   Mulai Game → Game Interface
    │                                     ↓
    │                                  Game Selesai
    │                                     ↓
    │                                  ├─→ Main Lagi (loop)
    │                                  └─→ Dashboard
    │
    └─→ Tentang Game → About Page
                          ↓
                       Mulai Sekarang → Dashboard
```

---

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl, 2xl)

### Adaptasi per Device:
- Grid columns: 1 → 2 → 3/4
- Font sizes: smaller → medium → larger
- Padding: compact → comfortable → spacious
- 3D canvas: full width pada semua device

---

## 🎯 Gameplay Mechanics

### Scoring System
- **Base Score**: 10 poin per jawaban benar
- **Streak Bonus**: +2 poin per streak level
- **Formula**: Score = 10 + (streak × 2)

### Difficulty Levels
- **Mudah**: Angka 1-10, operator +/-
- **Menengah**: Angka 1-20, operator +/-/×
- **Sulit**: Angka lebih besar, semua operator

### Timer
- **Duration**: 60 detik
- **Countdown**: Real-time update setiap detik
- **End Game**: Otomatis saat timer = 0

### Streak System
- **Increment**: +1 per jawaban benar
- **Reset**: Kembali ke 0 saat salah
- **Visual**: Fire emoji dengan counter

---

## 🧮 Fuzzy Logic Implementation

### Input Parameters
1. **Accuracy Rate**: Persentase jawaban benar
2. **Response Time**: Kecepatan menjawab
3. **Consistency**: Stabilitas performa

### Membership Functions
```
Mudah:     [0, 0, 40, 60]
Menengah:  [40, 50, 60, 70]
Sulit:     [60, 80, 100, 100]
```

### Rules
- IF accuracy HIGH AND speed FAST → Level UP
- IF accuracy LOW OR speed SLOW → Level DOWN
- IF accuracy MEDIUM → Level MAINTAIN

### Output
- Rekomendasi level berikutnya
- Visualisasi distribusi (Easy/Medium/Hard)
- Feedback untuk siswa

---

## 🎨 Color Palette Detail

### Primary Colors
- Blue: #3b82f6, #60a5fa, #93c5fd
- Purple: #8b5cf6, #a78bfa, #c4b5fd
- Pink: #ec4899, #f472b6, #f9a8d4

### Secondary Colors
- Green: #10b981, #34d399, #6ee7b7
- Yellow: #fbbf24, #fcd34d, #fde68a
- Orange: #f97316, #fb923c, #fdba74
- Red: #ef4444, #f87171, #fca5a5

### Neutral Colors
- Gray: #6b7280, #9ca3af, #d1d5db
- White: #ffffff
- Black: #000000

### Gradient Combinations
1. Blue → Purple → Pink
2. Cyan → Blue → Purple
3. Teal → Cyan → Blue
4. Green → Blue
5. Purple → Pink
6. Yellow → Orange

---

## ✅ Accessibility Features

- High contrast colors
- Large touch targets (min 44x44px)
- Clear visual feedback
- Keyboard navigation support
- Readable font sizes
- Emoji untuk visual cues
- Simple language untuk anak SD

---

## 🚀 Performance Optimizations

- Static page generation
- Component lazy loading
- Optimized 3D rendering
- Minimal re-renders
- Efficient state management
- CSS animations over JS
- Turbopack build optimization
