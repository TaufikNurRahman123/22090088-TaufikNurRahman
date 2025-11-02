"use client";

interface GameControlsProps {
  currentQuestion: {
    num1: number;
    num2: number;
    operator: string;
    answer: number;
  } | null;
  userAnswer: string;
  setUserAnswer: (value: string) => void;
  checkAnswer: () => void;
  feedback: 'correct' | 'wrong' | null;
  streak: number;
}

export default function GameControls({
  currentQuestion,
  userAnswer,
  setUserAnswer,
  checkAnswer,
  feedback,
  streak
}: GameControlsProps) {
  if (!currentQuestion) return null;

  const handleNumberClick = (num: number) => {
    setUserAnswer(userAnswer + num);
  };

  const handleClear = () => {
    setUserAnswer('');
  };

  const handleBackspace = () => {
    setUserAnswer(userAnswer.slice(0, -1));
  };

  const handleSubmit = () => {
    if (userAnswer !== '') {
      checkAnswer();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full justify-between">
      {/* Question Display */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Berapa hasilnya?</h2>
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-6 mb-4">
          <p className="text-5xl font-bold text-gray-800">
            {currentQuestion.num1} {currentQuestion.operator} {currentQuestion.num2} = ?
          </p>
        </div>

        {/* Streak Indicator */}
        {streak > 0 && (
          <div className="inline-block bg-orange-100 border-2 border-orange-300 rounded-full px-4 py-2 mb-4">
            <p className="text-orange-600 font-bold flex items-center gap-2">
              <span>🔥</span> Streak: {streak}x
            </p>
          </div>
        )}

        {/* Answer Input */}
        <div className={`bg-white border-4 rounded-2xl p-6 mb-4 transition-all duration-300 ${
          feedback === 'correct' ? 'border-green-400 bg-green-50' :
          feedback === 'wrong' ? 'border-red-400 bg-red-50' :
          'border-gray-300'
        }`}>
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value.replace(/[^0-9-]/g, ''))}
            onKeyPress={handleKeyPress}
            className="w-full text-4xl font-bold text-center bg-transparent outline-none text-gray-800"
            placeholder="?"
            autoFocus
          />
        </div>
      </div>

      {/* Number Pad */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => handleNumberClick(num)}
            className="bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-bold text-2xl py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 active:scale-95"
          >
            {num}
          </button>
        ))}
        <button
          onClick={handleClear}
          className="bg-gradient-to-br from-gray-400 to-gray-600 hover:from-gray-500 hover:to-gray-700 text-white font-bold text-xl py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 active:scale-95"
        >
          C
        </button>
        <button
          onClick={() => handleNumberClick(0)}
          className="bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-bold text-2xl py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 active:scale-95"
        >
          0
        </button>
        <button
          onClick={handleBackspace}
          className="bg-gradient-to-br from-gray-400 to-gray-600 hover:from-gray-500 hover:to-gray-700 text-white font-bold text-xl py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 active:scale-95"
        >
          ←
        </button>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={userAnswer === ''}
        className={`w-full font-bold text-2xl py-4 rounded-2xl shadow-xl transform transition-all duration-300 ${
          userAnswer === ''
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white hover:scale-105 active:scale-95'
        }`}
      >
        {userAnswer === '' ? 'Masukkan Jawaban' : 'Kirim Jawaban ✓'}
      </button>
    </div>
  );
}
