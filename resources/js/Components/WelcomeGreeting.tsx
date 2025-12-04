import { Sparkles, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { BackgroundHearts } from './BackgroundHearts';

interface WelcomeGreetingProps {
  onContinue: () => void;
}

export function WelcomeGreeting({ onContinue }: WelcomeGreetingProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <BackgroundHearts />
      <div className="max-w-2xl w-full text-center animate-fade-in relative z-10">
        <div className="mb-8 flex justify-center gap-4">
          <Sparkles className="w-12 h-12 text-pink-500 animate-bounce" />
          <Heart className="w-12 h-12 text-purple-500 animate-pulse" fill="currentColor" />
          <Sparkles className="w-12 h-12 text-pink-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border-2 border-purple-200">
          <h1 className="text-pink-600 mb-6">
            Hey Beautiful! 💖
          </h1>
          
          <div className="space-y-4 text-purple-700 mb-8">
            <p>
              Thank you for being here. Before I share something special with you, 
              I'd love to know a little about how you're doing.
            </p>
            <p>
              Just answer a few quick questions... 
              I promise it'll be worth it! 😊
            </p>
          </div>

          <Button
            onClick={onContinue}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-12 py-6"
          >
            Let's Start! ✨
          </Button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full bg-pink-300"
              style={{
                animation: 'pulse 1.5s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}