"use client";

import { useEffect, useState } from 'react';

export default function ProgressChart() {
  const [animatedData, setAnimatedData] = useState([0, 0, 0, 0, 0, 0, 0]);
  
  const weekData = [65, 72, 68, 85, 78, 88, 92];
  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedData(weekData);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const maxValue = Math.max(...weekData);

  return (
    <div className="w-full">
      <div className="flex items-end justify-between h-48 gap-2">
        {weekData.map((value, index) => {
          const height = (animatedData[index] / maxValue) * 100;
          const isToday = index === 6;
          
          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="relative w-full flex items-end justify-center h-40">
                <div 
                  className={`w-full rounded-t-lg transition-all duration-1000 ease-out ${
                    isToday 
                      ? 'bg-gradient-to-t from-purple-500 to-pink-500' 
                      : 'bg-gradient-to-t from-blue-400 to-blue-600'
                  }`}
                  style={{ height: `${height}%` }}
                >
                  {height > 20 && (
                    <div className="absolute top-2 left-0 right-0 text-center">
                      <span className="text-xs font-bold text-white">{value}%</span>
                    </div>
                  )}
                </div>
              </div>
              <div className={`text-xs font-semibold ${isToday ? 'text-purple-600' : 'text-gray-600'}`}>
                {days[index]}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">Progress 7 Hari Terakhir</p>
      </div>
    </div>
  );
}
