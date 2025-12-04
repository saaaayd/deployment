import { useState } from 'react';
import { Mail, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { BackgroundHearts } from './BackgroundHearts';

interface EmailInputProps {
  onSubmit: (email: string) => void;
}

export function EmailInput({ onSubmit }: EmailInputProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      setError('Please enter your email');
      return;
    }
    
    if (!email.includes('@gmail.com')) {
      setError('Please enter a valid Gmail address');
      return;
    }
    
    onSubmit(email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <BackgroundHearts />
      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <Heart className="w-16 h-16 text-pink-500 animate-pulse" fill="currentColor" />
              <Heart className="w-16 h-16 text-purple-500 animate-pulse absolute top-0 left-0 opacity-50" fill="currentColor" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>
          <h1 className="text-pink-600 mb-2">Welcome! 💕</h1>
          <p className="text-purple-600">I have something special to share with you...</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border-2 border-pink-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-purple-700 mb-2">
                Please enter your Gmail address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@gmail.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  className="pl-10 border-pink-300 focus:border-purple-400 focus:ring-purple-400"
                />
              </div>
              {error && <p className="text-pink-600 mt-2">{error}</p>}
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-6"
            >
              Continue
            </Button>
          </form>
        </div>

        <p className="text-center mt-6 text-purple-600">
          ✨ Get ready for something magical ✨
        </p>
      </div>
    </div>
  );
}