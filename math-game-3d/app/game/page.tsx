"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import MathGame3D from '@/components/MathGame3D';
import GameControls from '@/components/GameControls';

interface Question {
  num1: number;
  num2: number;
  operator: string;
  answer: number;
}

export default function GamePage() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [streak, setStreak] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);

  const operators = ['+', '-', '×'];

  const generateQuestion = () => {
    const operator = operators[Math.floor(Math.random() * operators.length)];
    let num1 = Math.floor(Math.random() * 20) + 1;
    let num2 = Math.floor(Math.random() * 20) + 1;
    let answer = 0;

    switch (operator) {
      case '+':
        answer = num1 + num2;
        break;
      case '-':
        if (num1 < num2) [num1, num2] = [num2, num1];
        answer = num1 - num2;
        break;
      case '×':
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        answer = num1 * num2;
        break;
    }

    setCurrentQuestion({ num1, num2, operator, answer });
    setUserAnswer('');
    setFeedback(null);
  };

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(60);
    setStreak(0);
    setQuestionsAnswered(0);
    generateQuestion();
  };

  const checkAnswer = () => {
    if (!currentQuestion || userAnswer === '') return;

    const isCorrect = parseInt(userAnswer) === currentQuestion.answer;
    
    if (isCorrect) {
      setScore(score + 10 + (streak * 2));
      setStreak(streak + 1);
      setFeedback('correct');
    } else {
      setStreak(0);
      setFeedback('wrong');
    }

    setQuestionsAnswered(questionsAnswered + 1);

    setTimeout(() => {
      generateQuestion();
    }, 1000);
  };

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setIsPlaying(false);
    }
  }, [isPlaying, timeLeft]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/dashboard">
              <button className="text-white hover:text-white/80 transition-colors flex items-center gap-2">
                <span>←</span> Dashboard
              </button>
            </Link>
            <h1 className="text-2xl font-bold text-white">🎮 Game Matematika 3D</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Game Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
            <div className="flex items-center gap-3">
              <span className="text-3xl">⏱️</span>
              <div>
                <p className="text-xs text-gray-600">Waktu</p>
                <p className="text-2xl font-bold text-blue-600">{timeLeft}s</p>
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
            <div className="flex items-center gap-3">
              <span className="text-3xl">⭐</span>
              <div>
                <p className="text-xs text-gray-600">Skor</p>
                <p className="text-2xl font-bold text-yellow-600">{score}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🔥</span>
              <div>
                <p className="text-xs text-gray-600">Streak</p>
                <p className="text-2xl font-bold text-orange-600">{streak}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📝</span>
              <div>
                <p className="text-xs text-gray-600">Soal</p>
                <p className="text-2xl font-bold text-green-600">{questionsAnswered}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Game Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 3D Visualization */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ height: '500px' }}>
            <MathGame3D 
              question={currentQuestion} 
              feedback={feedback}
              isPlaying={isPlaying}
            />
          </div>

          {/* Game Controls */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            {!isPlaying && timeLeft === 60 ? (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="text-8xl mb-6">🎯</div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Siap Bermain?</h2>
                <p className="text-gray-600 mb-8 text-center">
                  Jawab sebanyak mungkin soal matematika dalam 60 detik!
                </p>
                <button
                  onClick={startGame}
                  className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Mulai Game! 🚀
                </button>
              </div>
            ) : timeLeft === 0 ? (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="text-8xl mb-6">🎉</div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Game Selesai!</h2>
                <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6 w-full">
                  <p className="text-center mb-2">
                    <span className="text-gray-600">Skor Akhir:</span>
                  </p>
                  <p className="text-5xl font-bold text-purple-600 text-center">{score}</p>
                  <p className="text-center mt-4 text-gray-600">
                    Soal Dijawab: <span className="font-bold">{questionsAnswered}</span>
                  </p>
                  <p className="text-center text-gray-600">
                    Akurasi: <span className="font-bold">{questionsAnswered > 0 ? Math.round((score / (questionsAnswered * 10)) * 100) : 0}%</span>
                  </p>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={startGame}
                    className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-3 px-8 rounded-full text-xl shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    Main Lagi 🔄
                  </button>
                  <Link href="/dashboard">
                    <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-8 rounded-full text-xl shadow-xl transform hover:scale-105 transition-all duration-300">
                      Dashboard 📊
                    </button>
                  </Link>
                </div>
              </div>
            ) : (
              <GameControls
                currentQuestion={currentQuestion}
                userAnswer={userAnswer}
                setUserAnswer={setUserAnswer}
                checkAnswer={checkAnswer}
                feedback={feedback}
                streak={streak}
              />
            )}
          </div>
        </div>

        {/* Tips Section */}
        {isPlaying && (
          <div className="mt-8 bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
            <div className="flex items-start gap-4">
              <span className="text-3xl">💡</span>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Tips:</h3>
                <p className="text-gray-600 text-sm">
                  Jawab dengan cepat dan benar untuk mendapatkan bonus streak! Setiap jawaban benar berturut-turut akan menambah poin bonus.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
