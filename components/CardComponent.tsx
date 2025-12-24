import React from 'react';
import { Card } from '../types';
import { HelpCircle } from 'lucide-react';

interface CardProps {
  card: Card;
  onClick: (card: Card) => void;
  disabled: boolean;
}

export const CardComponent: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  const handleClick = () => {
    if (!disabled && !card.isFlipped && !card.isMatched) {
      onClick(card);
    }
  };

  return (
    <div 
      className={`relative h-24 w-full sm:h-32 cursor-pointer perspective-1000 group ${
        card.isMatched ? 'opacity-50 cursor-default' : 'hover:-translate-y-1'
      } transition-transform duration-300`}
      onClick={handleClick}
    >
      <div
        className={`w-full h-full relative transition-all duration-500 transform-style-3d shadow-xl rounded-xl ${
          card.isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Face (Hidden/Question Mark) */}
        <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center border-2 border-indigo-400/30">
          <HelpCircle className="text-white/20 w-10 h-10 sm:w-12 sm:h-12" />
        </div>

        {/* Back Face (Revealed Emoji) */}
        <div className="absolute w-full h-full backface-hidden bg-white rounded-xl flex items-center justify-center rotate-y-180 border-4 border-purple-500">
          <span className="text-4xl sm:text-5xl select-none animate-bounce-short">
            {card.emoji}
          </span>
        </div>
      </div>
    </div>
  );
};