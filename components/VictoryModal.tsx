import React from 'react';
import { formatTime } from '../utils/gameLogic';
import { Star, RefreshCw } from 'lucide-react';

interface VictoryModalProps {
  isOpen: boolean;
  moves: number;
  time: number;
  onRestart: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({ isOpen, moves, time, onRestart }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-800 rounded-2xl shadow-2xl p-8 max-w-sm w-full border border-slate-700 text-center transform transition-all animate-scale-up">
        <div className="flex justify-center -mt-16 mb-6">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-4 rounded-full shadow-xl shadow-orange-500/20">
            <Star className="w-12 h-12 text-white fill-white" />
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-white mb-2">You Won!</h2>
        <p className="text-slate-400 mb-8">Amazing memory! Here is how you performed:</p>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-700/50 p-4 rounded-xl">
            <p className="text-slate-400 text-sm mb-1">Time</p>
            <p className="text-2xl font-bold text-emerald-400 font-mono">{formatTime(time)}</p>
          </div>
          <div className="bg-slate-700/50 p-4 rounded-xl">
            <p className="text-slate-400 text-sm mb-1">Moves</p>
            <p className="text-2xl font-bold text-indigo-400">{moves}</p>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <RefreshCw size={20} />
          Play Again
        </button>
      </div>
    </div>
  );
};