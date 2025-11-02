"use client";

interface FuzzyLevelIndicatorProps {
  fuzzyScore: {
    easy: number;
    medium: number;
    hard: number;
  };
}

export default function FuzzyLevelIndicator({ fuzzyScore }: FuzzyLevelIndicatorProps) {
  const total = fuzzyScore.easy + fuzzyScore.medium + fuzzyScore.hard;
  const easyPercent = (fuzzyScore.easy / total) * 100;
  const mediumPercent = (fuzzyScore.medium / total) * 100;
  const hardPercent = (fuzzyScore.hard / total) * 100;

  const getDominantLevel = () => {
    if (fuzzyScore.hard > fuzzyScore.medium && fuzzyScore.hard > fuzzyScore.easy) {
      return { level: 'Sulit', color: 'text-red-600', emoji: '🔥' };
    } else if (fuzzyScore.medium >= fuzzyScore.easy && fuzzyScore.medium >= fuzzyScore.hard) {
      return { level: 'Menengah', color: 'text-yellow-600', emoji: '⚡' };
    } else {
      return { level: 'Mudah', color: 'text-green-600', emoji: '🌟' };
    }
  };

  const dominant = getDominantLevel();

  return (
    <div>
      {/* Current Level Display */}
      <div className="text-center mb-6 p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl">
        <p className="text-gray-600 mb-2">Rekomendasi Level Berikutnya</p>
        <div className="flex items-center justify-center gap-3">
          <span className="text-4xl">{dominant.emoji}</span>
          <p className={`text-3xl font-bold ${dominant.color}`}>{dominant.level}</p>
        </div>
      </div>

      {/* Fuzzy Logic Bars */}
      <div className="space-y-4">
        {/* Easy */}
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <span>🌟</span> Mudah
            </span>
            <span className="text-sm font-bold text-green-600">{easyPercent.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
              style={{ width: `${easyPercent}%` }}
            >
              {easyPercent > 10 && <span className="text-xs text-white font-bold">{fuzzyScore.easy}</span>}
            </div>
          </div>
        </div>

        {/* Medium */}
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <span>⚡</span> Menengah
            </span>
            <span className="text-sm font-bold text-yellow-600">{mediumPercent.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
              style={{ width: `${mediumPercent}%` }}
            >
              {mediumPercent > 10 && <span className="text-xs text-white font-bold">{fuzzyScore.medium}</span>}
            </div>
          </div>
        </div>

        {/* Hard */}
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <span>🔥</span> Sulit
            </span>
            <span className="text-sm font-bold text-red-600">{hardPercent.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-red-400 to-red-600 h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
              style={{ width: `${hardPercent}%` }}
            >
              {hardPercent > 10 && <span className="text-xs text-white font-bold">{fuzzyScore.hard}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Fuzzy Logic Explanation */}
      <div className="mt-6 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
        <p className="text-xs text-gray-700 leading-relaxed">
          <strong>Cara Kerja Fuzzy Logic:</strong> Sistem menganalisis kecepatan jawaban, tingkat akurasi, dan konsistensi performa untuk menentukan tingkat kesulitan yang paling sesuai dengan kemampuan Anda saat ini.
        </p>
      </div>
    </div>
  );
}
