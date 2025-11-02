"use client";

import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-teal-400 via-cyan-500 to-blue-600">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/">
              <button className="text-white hover:text-white/80 transition-colors flex items-center gap-2">
                <span>←</span> Kembali
              </button>
            </Link>
            <h1 className="text-2xl font-bold text-white">Tentang Game</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Main Info Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">🎓</div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Game Edukasi Matematika 3D
            </h1>
            <div className="max-w-3xl mx-auto">
              <p className="text-xl text-gray-700 leading-relaxed">
                <strong>Pengembangan Game Edukasi 3D Pelajaran Matematika Menggunakan Algoritma Fuzzy Logic Untuk Sistem Penilaian Dinamis Bagi Siswa Sekolah Dasar</strong>
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Tujuan</h3>
              <p className="text-gray-700 leading-relaxed">
                Membantu siswa sekolah dasar belajar matematika dengan cara yang menyenangkan dan interaktif melalui visualisasi 3D dan gameplay yang engaging.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Fuzzy Logic</h3>
              <p className="text-gray-700 leading-relaxed">
                Sistem penilaian cerdas yang menganalisis performa siswa secara real-time dan menyesuaikan tingkat kesulitan soal secara dinamis untuk pengalaman belajar yang optimal.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Fitur Utama</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
              <div className="text-5xl mb-4">🎮</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Gameplay Interaktif</h4>
              <p className="text-gray-700">
                Soal matematika disajikan dalam bentuk 3D yang menarik dan mudah dipahami
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl">
              <div className="text-5xl mb-4">📊</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Tracking Progress</h4>
              <p className="text-gray-700">
                Pantau perkembangan belajar dengan statistik dan visualisasi yang jelas
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl">
              <div className="text-5xl mb-4">🏆</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Sistem Reward</h4>
              <p className="text-gray-700">
                Dapatkan poin, streak bonus, dan achievement untuk memotivasi belajar
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
              <div className="text-5xl mb-4">⚡</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Adaptive Learning</h4>
              <p className="text-gray-700">
                Tingkat kesulitan menyesuaikan dengan kemampuan siswa secara otomatis
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl">
              <div className="text-5xl mb-4">🎨</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Visual Menarik</h4>
              <p className="text-gray-700">
                Desain colorful dan animasi 3D yang ramah untuk anak-anak
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
              <div className="text-5xl mb-4">📱</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Responsive Design</h4>
              <p className="text-gray-700">
                Dapat dimainkan di berbagai perangkat: desktop, tablet, dan mobile
              </p>
            </div>
          </div>
        </div>

        {/* How Fuzzy Logic Works */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Cara Kerja Fuzzy Logic
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-green-50 to-green-100 rounded-2xl">
              <div className="text-4xl">1️⃣</div>
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">Analisis Performa</h4>
                <p className="text-gray-700">
                  Sistem menganalisis kecepatan jawaban, tingkat akurasi, dan konsistensi performa siswa dalam menjawab soal.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl">
              <div className="text-4xl">2️⃣</div>
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">Klasifikasi Level</h4>
                <p className="text-gray-700">
                  Berdasarkan analisis, sistem mengklasifikasikan kemampuan siswa ke dalam tiga kategori: Mudah, Menengah, atau Sulit.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl">
              <div className="text-4xl">3️⃣</div>
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">Penyesuaian Dinamis</h4>
                <p className="text-gray-700">
                  Tingkat kesulitan soal disesuaikan secara real-time untuk memberikan tantangan yang tepat dan mendorong pembelajaran optimal.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-pink-50 to-pink-100 rounded-2xl">
              <div className="text-4xl">4️⃣</div>
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">Feedback & Rekomendasi</h4>
                <p className="text-gray-700">
                  Siswa mendapatkan feedback visual dan rekomendasi level berikutnya untuk memaksimalkan progress belajar.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Siap Memulai Petualangan Matematika?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Mari belajar matematika dengan cara yang menyenangkan!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <button className="bg-white hover:bg-gray-100 text-purple-600 font-bold py-4 px-8 rounded-full text-xl shadow-xl transform hover:scale-105 transition-all duration-300">
                Mulai Sekarang 🚀
              </button>
            </Link>
            <Link href="/">
              <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-bold py-4 px-8 rounded-full text-xl shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-white">
                Kembali ke Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
