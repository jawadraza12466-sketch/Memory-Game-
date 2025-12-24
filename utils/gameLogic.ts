import { Card } from '../types';
import { EMOJI_SET } from '../constants';

export const generateDeck = (): Card[] => {
  const cards: Card[] = [];
  
  // Create pairs
  EMOJI_SET.forEach((emoji) => {
    // Pair 1
    cards.push({
      id: `${emoji}-1-${Math.random().toString(36).substr(2, 9)}`,
      emoji,
      isFlipped: false,
      isMatched: false,
    });
    // Pair 2
    cards.push({
      id: `${emoji}-2-${Math.random().toString(36).substr(2, 9)}`,
      emoji,
      isFlipped: false,
      isMatched: false,
    });
  });

  return shuffleArray(cards);
};

export const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};