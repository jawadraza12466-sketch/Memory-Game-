import React, { useState, useEffect, useCallback } from 'react';
import { CardComponent } from './components/CardComponent';
import { StatsBoard } from './components/StatsBoard';
import { VictoryModal } from './components/VictoryModal';
import { generateDeck } from './utils/gameLogic';
import { Card, GameState } from './types';
import { FLIP_DELAY_MS } from './constants';
import { BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<Card[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);
  const [timer, setTimer] = useState<number>(0);
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [bestTime, setBestTime] = useState<number | null>(() => {
    const saved = localStorage.getItem('mindmatch-best-time');
    return saved ? parseInt(saved, 10) : null;
  });
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Initialize game
  const startNewGame = useCallback(() => {
    const newDeck = generateDeck();
    setCards(newDeck);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setTimer(0);
    setGameState(GameState.PLAYING);
    setIsProcessing(false);
  }, []);

  // Initial load
  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  // Timer logic
  useEffect(() => {
    let interval: number;
    if (gameState === GameState.PLAYING) {
      interval = window.setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  // Check for win condition
  useEffect(() => {
    if (matchedPairs === cards.length / 2 && cards.length > 0) {
      setGameState(GameState.WON);
      if (bestTime === null || timer < bestTime) {
        setBestTime(timer);
        localStorage.setItem('mindmatch-best-time', timer.toString());
      }
    }
  }, [matchedPairs, cards.length, timer, bestTime]);

  const handleCardClick = (clickedCard: Card) => {
    // Validation checks
    if (
      gameState !== GameState.PLAYING ||
      isProcessing ||
      clickedCard.isFlipped ||
      clickedCard.isMatched
    ) {
      return;
    }

    // Flip the clicked card
    const newCards = cards.map((card) =>
      card.id === clickedCard.id ? { ...card, isFlipped: true } : card
    );
    setCards(newCards);

    const newFlippedCards = [...flippedCards, clickedCard];
    setFlippedCards(newFlippedCards);

    // If 2 cards are flipped, check for match
    if (newFlippedCards.length === 2) {
      setIsProcessing(true);
      setMoves((prev) => prev + 1);
      checkForMatch(newFlippedCards, newCards);
    }
  };

  const checkForMatch = (currentFlipped: Card[], currentCards: Card[]) => {
    const [card1, card2] = currentFlipped;
    const isMatch = card1.emoji === card2.emoji;

    if (isMatch) {
      // Match found
      setTimeout(() => {
        const matchedCards = currentCards.map((card) =>
          card.id === card1.id || card.id === card2.id
            ? { ...card, isMatched: true, isFlipped: true }
            : card
        );
        setCards(matchedCards);
        setFlippedCards([]);
        setMatchedPairs((prev) => prev + 1);
        setIsProcessing(false);
      }, 500); // Short delay to see the second card flip
    } else {
      // No match
      setTimeout(() => {
        const resetCards = currentCards.map((card) =>
          card.id === card1.id || card.id === card2.id
            ? { ...card, isFlipped: false }
            : card
        );
        setCards(resetCards);
        setFlippedCards([]);
        setIsProcessing(false);
      }, FLIP_DELAY_MS);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center py-8 px-4 sm:px-6">
      
      {/* Header */}
      <div className="w-full max-w-4xl flex items-center justify-center mb-8 relative">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/20">
            <BrainCircuit className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
            MindMatch
          </h1>
        </div>
      </div>

      {/* Stats Board */}
      <div className="mb-8 w-full flex justify-center sticky top-4 z-10">
        <StatsBoard 
          moves={moves} 
          timer={timer} 
          bestTime={bestTime}
          onReset={startNewGame} 
        />
      </div>

      {/* Game Grid */}
      <div className="w-full max-w-4xl grid grid-cols-4 gap-3 sm:gap-4 md:gap-6 auto-rows-fr perspective-1000">
        {cards.map((card) => (
          <CardComponent
            key={card.id}
            card={card}
            onClick={handleCardClick}
            disabled={isProcessing}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="mt-12 text-slate-500 text-sm font-medium">
        Train your brain, one flip at a time.
      </div>

      {/* Victory Modal */}
      <VictoryModal
        isOpen={gameState === GameState.WON}
        moves={moves}
        time={timer}
        onRestart={startNewGame}
      />
    </div>
  );
};

export default App;