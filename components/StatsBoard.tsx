import React from 'react';
import { Timer, Move, Trophy } from 'lucide-react';
import { formatTime } from '../utils/gameLogic';

interface StatsBoardProps {
  moves: number;
  timer: number;
  bestTime: number | null;
  onReset: () => void;
}

export const StatsBoard: React.FC<StatsBoardProps> = ({ moves, timer, bestTime, onReset }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-800/50 backdrop-blur-md p-4 rounded-2xl border border-slate-700 shadow-lg w-full max-w-4xl gap-4">
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-indigo-300">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <Move size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider font-semibold opacity-70">Moves</span>
            <span className="text-xl font-bold text-white">{moves}</span>
          </div>
        </div>

        <div className="w-px h-10 bg-slate-700 hidden sm:block"></div>

        <div className="flex items-center gap-2 text-emerald-300">
          <div className="p-2 bg-emerald-500/20 rounded-lg">
            <Timer size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider font-semibold opacity-70">Time</span>
            <span className="text-xl font-bold text-white font-mono">{formatTime(timer)}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 w-full sm:w-auto">
        {bestTime !== null && (
          <div className="flex items-center gap-2 text-amber-400 mr-auto sm:mr-4">
            <Trophy size={16} />
            <span className="text-sm font-medium">Best: {formatTime(bestTime)}</span>
          </div>
        )}
        
        <button
          onClick={onReset}
          className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-lg shadow-lg shadow-indigo-500/20 transition-all active:scale-95 text-sm"
        >
          Restart Game
        </button>
      </div>
    </div>
  );
};