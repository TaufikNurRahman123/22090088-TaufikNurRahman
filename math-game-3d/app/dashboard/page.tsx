"use client";

import { useState } from 'react';
import Link from 'next/link';
import FuzzyLevelIndicator from '@/components/FuzzyLevelIndicator';
import ProgressChart from '@/components/ProgressChart';

export default function Dashboard() {
  const [studentData] = useState({
    name: "Siswa",
    level: "Menengah",
    score: 750,
    accuracy: 85,
    gamesPlayed: 12,
    streak: 5,
    fuzzyScore: {
      easy: 20,
      medium: 60,
      hard: 20
    }
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/">
              <button className="text-white hover:text-white/80 transition-colors flex items-center gap-2">
                <span>←</span> Kembali
              </button>
            </Link>
            <h1 className="text-2xl font-bold text-white">Dashboard Siswa</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full w-24 h-24 flex items-center justify-center text-5xl shadow-lg">
              👦
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Selamat Datang, {studentData.name}! 🎉
              </h2>
              <p className="text-gray-600 text-lg">
                Level Saat Ini: <span className="font-bold text-purple-600">{studentData.level}</span>
              </p>
            </div>
            <Link href="/game">
              <button className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full text-xl shadow-xl transform hover:scale-105 transition-all duration-300">
                🎮 Mulai Game
              </button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl">🏆</div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">Total Skor</p>
                <p className="text-3xl font-bold text-yellow-500">{studentData.score}</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl">🎯</div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">Akurasi</p>
                <p className="text-3xl font-bold text-green-500">{studentData.accuracy}%</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: `${studentData.accuracy}%` }}></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl">🎲</div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">Game Dimainkan</p>
                <p className="text-3xl font-bold text-blue-500">{studentData.gamesPlayed}</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl">🔥</div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">Streak Hari</p>
                <p className="text-3xl font-bold text-orange-500">{studentData.streak}</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-orange-500 h-2 rounded-full" style={{ width: '50%' }}></div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Fuzzy Logic Level Indicator */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span>🧠</span> Sistem Penilaian Fuzzy Logic
            </h3>
            <FuzzyLevelIndicator fuzzyScore={studentData.fuzzyScore} />
            <div className="mt-6 p-4 bg-purple-50 rounded-xl">
              <p className="text-sm text-gray-700">
                <strong>💡 Info:</strong> Sistem fuzzy logic menganalisis performa Anda dan menyesuaikan tingkat kesulitan secara dinamis untuk pengalaman belajar yang optimal.
              </p>
            </div>
          </div>

          {/* Progress Chart */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span>📈</span> Progress Belajar
            </h3>
            <ProgressChart />
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-green-50 rounded-xl">
                <p className="text-2xl font-bold text-green-600">24</p>
                <p className="text-xs text-gray-600">Soal Benar</p>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-xl">
                <p className="text-2xl font-bold text-red-600">4</p>
                <p className="text-xs text-gray-600">Soal Salah</p>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-xl">
                <p className="text-2xl font-bold text-blue-600">86%</p>
                <p className="text-xs text-gray-600">Tingkat Keberhasilan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mt-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span>🏅</span> Pencapaian Terbaru
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl transform hover:scale-105 transition-all">
              <div className="text-4xl mb-2">🥇</div>
              <p className="font-bold text-sm">Pemula Hebat</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl transform hover:scale-105 transition-all">
              <div className="text-4xl mb-2">⭐</div>
              <p className="font-bold text-sm">10 Game Selesai</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-100 to-green-200 rounded-xl transform hover:scale-105 transition-all">
              <div className="text-4xl mb-2">🎯</div>
              <p className="font-bold text-sm">Akurasi Tinggi</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl transform hover:scale-105 transition-all opacity-50">
              <div className="text-4xl mb-2">🔒</div>
              <p className="font-bold text-sm">Master Matematika</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
