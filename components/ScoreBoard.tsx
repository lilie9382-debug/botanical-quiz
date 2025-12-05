import React from 'react';
import { QuizStats } from '../types';

interface ScoreBoardProps {
  stats: QuizStats;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ stats }) => {
  return (
    <div className="flex gap-4 items-center bg-white border border-stone-200 px-4 py-2 rounded-xl shadow-sm">
      <div className="flex flex-col items-center px-2">
        <span className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Score</span>
        <span className="text-lg font-bold text-stone-800">{stats.correct} / {stats.total}</span>
      </div>
      <div className="w-px h-8 bg-stone-200"></div>
      <div className="flex flex-col items-center px-2">
        <span className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Streak</span>
        <div className="flex items-center gap-1">
          <span className="text-lg font-bold text-orange-500">{stats.streak}</span>
          <span className="text-orange-400 text-xs">🔥</span>
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;