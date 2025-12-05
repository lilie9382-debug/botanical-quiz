import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PLANTS } from './constants';
import { GameState, QuizStats, Plant } from './types';
import QuizCard from './components/QuizCard';
import Button from './components/Button';
import ScoreBoard from './components/ScoreBoard';

const App: React.FC = () => {
  // State
  const [currentPlant, setCurrentPlant] = useState<Plant | null>(null);
  const [speciesInput, setSpeciesInput] = useState('');
  const [familyInput, setFamilyInput] = useState('');
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [stats, setStats] = useState<QuizStats>({ total: 0, correct: 0, streak: 0 });
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  
  // Refs for focusing inputs
  const speciesInputRef = useRef<HTMLInputElement>(null);

  // Initialize random plant
  const pickRandomPlant = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * PLANTS.length);
    setCurrentPlant(PLANTS[randomIndex]);
    setGameState(GameState.IDLE);
    setSpeciesInput('');
    setFamilyInput('');
    setFeedbackMessage('');
    
    // Auto focus on next turn (slight delay to allow render)
    setTimeout(() => {
      speciesInputRef.current?.focus();
    }, 100);
  }, []);

  // Initial Load
  useEffect(() => {
    pickRandomPlant();
  }, [pickRandomPlant]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPlant) return;

    if (gameState !== GameState.IDLE) {
      // If already submitted, move to next
      pickRandomPlant();
      return;
    }

    const speciesGuess = speciesInput.trim();
    const familyGuess = familyInput.trim();

    if (!speciesGuess || !familyGuess) {
      setFeedbackMessage('请输入植物名和科名');
      return;
    }

    const isSpeciesCorrect = speciesGuess === currentPlant.species;
    const isFamilyCorrect = familyGuess === currentPlant.family;
    const isTotallyCorrect = isSpeciesCorrect && isFamilyCorrect;

    if (isTotallyCorrect) {
      setGameState(GameState.CORRECT);
      setStats(prev => ({
        total: prev.total + 1,
        correct: prev.correct + 1,
        streak: prev.streak + 1
      }));
    } else {
      setGameState(GameState.WRONG);
      setStats(prev => ({
        ...prev,
        total: prev.total + 1,
        streak: 0
      }));
    }
  };

  const handleSkip = () => {
    setStats(prev => ({ ...prev, total: prev.total + 1, streak: 0 }));
    setGameState(GameState.WRONG); // Reveal answer effectively
  };

  const getStatusColor = () => {
    if (gameState === GameState.CORRECT) return 'bg-emerald-50 border-emerald-200 text-emerald-800';
    if (gameState === GameState.WRONG) return 'bg-rose-50 border-rose-200 text-rose-800';
    return 'bg-white border-stone-200';
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
      
      {/* Header */}
      <header className="w-full flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-emerald-900">植物识别</h1>
          <p className="text-sm text-stone-500">What plant is this?</p>
        </div>
        <ScoreBoard stats={stats} />
      </header>

      {/* Main Content Card */}
      <main className="w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100">
        
        {/* Image Section */}
        <div className="p-4 sm:p-6 pb-0">
          {currentPlant && <QuizCard plant={currentPlant} />}
        </div>

        {/* Interaction Section */}
        <div className="p-4 sm:p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-500 uppercase tracking-wide ml-1">
                  植物名 (Species)
                </label>
                <input
                  ref={speciesInputRef}
                  type="text"
                  value={speciesInput}
                  onChange={(e) => setSpeciesInput(e.target.value)}
                  disabled={gameState !== GameState.IDLE}
                  className={`w-full px-4 py-3 rounded-xl border-2 bg-stone-50 focus:bg-white transition-colors outline-none ${
                    gameState === GameState.WRONG && currentPlant?.species !== speciesInput.trim() 
                      ? 'border-rose-300 bg-rose-50' 
                      : gameState === GameState.CORRECT 
                        ? 'border-emerald-300 bg-emerald-50'
                        : 'border-stone-200 focus:border-emerald-500'
                  }`}
                  placeholder="例如：三角梅"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-500 uppercase tracking-wide ml-1">
                  科名 (Family)
                </label>
                <input
                  type="text"
                  value={familyInput}
                  onChange={(e) => setFamilyInput(e.target.value)}
                  disabled={gameState !== GameState.IDLE}
                  className={`w-full px-4 py-3 rounded-xl border-2 bg-stone-50 focus:bg-white transition-colors outline-none ${
                     gameState === GameState.WRONG && currentPlant?.family !== familyInput.trim() 
                      ? 'border-rose-300 bg-rose-50' 
                      : gameState === GameState.CORRECT 
                        ? 'border-emerald-300 bg-emerald-50'
                        : 'border-stone-200 focus:border-emerald-500'
                  }`}
                  placeholder="例如：紫茉莉科"
                />
              </div>
            </div>

            {/* Validation Message */}
            {feedbackMessage && gameState === GameState.IDLE && (
              <p className="text-amber-600 text-sm font-medium animate-bounce text-center">
                {feedbackMessage}
              </p>
            )}

            {/* Feedback / Result Area */}
            {gameState !== GameState.IDLE && (
              <div className={`p-4 rounded-xl border ${getStatusColor()} flex flex-col items-center text-center animate-fade-in`}>
                <h3 className="font-bold text-lg mb-1">
                  {gameState === GameState.CORRECT ? '回答正确! 🎉' : '回答错误'}
                </h3>
                
                {gameState === GameState.WRONG && currentPlant && (
                  <div className="mt-2 space-y-1">
                    <p className="text-sm">正确答案是：</p>
                    <div className="text-lg font-bold">
                      {currentPlant.species} <span className="mx-1 text-stone-400">|</span> {currentPlant.family}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="pt-2 flex gap-3">
              {gameState === GameState.IDLE ? (
                <>
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="flex-1"
                    onClick={handleSkip}
                  >
                    不知道 / 跳过
                  </Button>
                  <Button 
                    type="submit" 
                    className="flex-[2]"
                  >
                    提交答案
                  </Button>
                </>
              ) : (
                <Button 
                  type="button" 
                  onClick={pickRandomPlant} 
                  fullWidth
                  className="animate-pulse-slow"
                >
                  下一题 (Next Plant) &rarr;
                </Button>
              )}
            </div>
          </form>
        </div>
      </main>

      <footer className="mt-12 text-center text-stone-400 text-sm">
        <p>Ensure your images are located in <code>/images/[id].jpg</code></p>
      </footer>
    </div>
  );
};

export default App;