"use client";

import { useState } from 'react';
import Link from 'next/link';
import FloatingNumbers from '@/components/FloatingNumbers';

export default function Home() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 overflow-hidden">
      {/* Background 3D Animation */}
      <div className="absolute inset-0 z-0">
        <FloatingNumbers />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Logo/Badge */}
        <div className="mb-8 animate-bounce">
          <div className="bg-white rounded-full p-6 shadow-2xl">
            <span className="text-6xl">🎮</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white text-center mb-4 drop-shadow-lg">
          Game Edukasi Matematika 3D
        </h1>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-3xl">
          <p className="text-xl md:text-2xl text-white text-center font-semibold">
            Pengembangan Game Edukasi 3D Pelajaran Matematika
          </p>
          <p className="text-lg md:text-xl text-white/90 text-center mt-2">
            Menggunakan Algoritma Fuzzy Logic Untuk Sistem Penilaian Dinamis
          </p>
          <p className="text-md md:text-lg text-white/80 text-center mt-2">
            Bagi Siswa Sekolah Dasar
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Link href="/dashboard">
            <button
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-bold py-4 px-8 rounded-full text-xl shadow-2xl transform hover:scale-110 transition-all duration-300 flex items-center gap-2"
            >
              <span>🚀</span>
              Mulai Bermain
            </button>
          </Link>
          
          <Link href="/about">
            <button className="bg-white/30 backdrop-blur-sm hover:bg-white/40 text-white font-bold py-4 px-8 rounded-full text-xl shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-white/50">
              Tentang Game
            </button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mt-8">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-5xl mb-3">🎯</div>
            <h3 className="text-xl font-bold text-white mb-2">Pembelajaran Interaktif</h3>
            <p className="text-white/80">Belajar matematika dengan cara yang menyenangkan dan interaktif</p>
          </div>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-5xl mb-3">🧠</div>
            <h3 className="text-xl font-bold text-white mb-2">Sistem Penilaian Cerdas</h3>
            <p className="text-white/80">Fuzzy Logic menyesuaikan tingkat kesulitan sesuai kemampuan</p>
          </div>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-5xl mb-3">📊</div>
            <h3 className="text-xl font-bold text-white mb-2">Tracking Progress</h3>
            <p className="text-white/80">Pantau perkembangan belajar secara real-time</p>
          </div>
        </div>
      </div>
    </main>
  );
}
