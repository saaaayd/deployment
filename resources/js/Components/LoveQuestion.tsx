import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Heart, X } from 'lucide-react';
import { BackgroundHearts } from './BackgroundHearts';

interface LoveQuestionProps {
  onYes: () => void;
}

export function LoveQuestion({ onYes }: LoveQuestionProps) {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);
  const [attempts, setAttempts] = useState(0);

  const moveNoButton = () => {
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    
    // Increase yes button size
    setYesScale(1 + (newAttempts * 0.3));
    
    // Move no button to random position
    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 100;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    setNoPosition({ x: randomX, y: randomY });
  };

  useEffect(() => {
    // Initialize no button position
    setNoPosition({ x: window.innerWidth / 2 + 100, y: window.innerHeight / 2 });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <BackgroundHearts />
      <div className="max-w-2xl w-full text-center animate-fade-in z-10 relative">
        <div className="mb-6">
          <div className="flex items-center gap-2 justify-center mb-4">
            <span className="text-purple-600">
              Question 5 of 5
            </span>
            <Heart className="w-4 h-4 text-pink-500" fill="currentColor" />
          </div>
          <div className="w-full bg-white/50 rounded-full h-2">
            <div className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full w-full" />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border-2 border-pink-200">
          <div className="mb-8 flex justify-center">
            <Heart className="w-20 h-20 text-pink-500 animate-pulse" fill="currentColor" />
          </div>

          <h2 className="text-pink-600 mb-12">
            Do you love me? 💕
          </h2>

          <div className="flex items-center justify-center gap-8 relative">
            <Button
              onClick={onYes}
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white transition-all duration-500 relative z-20"
              style={{
                transform: `scale(${yesScale})`,
                padding: `${yesScale * 1.5}rem ${yesScale * 3}rem`,
              }}
            >
              <Heart className="w-5 h-5 mr-2" fill="currentColor" />
              Yes! 💖
            </Button>
          </div>

          {attempts > 0 && (
            <p className="mt-8 text-purple-600 animate-bounce">
              {attempts < 3 && "Come on... you know the answer! 😊"}
              {attempts >= 3 && attempts < 6 && "Just click the YES button! 💕"}
              {attempts >= 6 && attempts < 10 && "The YES button is getting bigger to help you! 😄"}
              {attempts >= 10 && "I know you love me! Just admit it! 💖"}
            </p>
          )}
        </div>
      </div>

      {/* Floating No button */}
      <Button
        onClick={moveNoButton}
        onMouseEnter={moveNoButton}
        className="fixed bg-gray-400 hover:bg-gray-500 text-white transition-all duration-300 z-30"
        style={{
          left: `${noPosition.x}px`,
          top: `${noPosition.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <X className="w-4 h-4 mr-2" />
        No
      </Button>
    </div>
  );
}