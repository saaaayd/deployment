import { Button } from './ui/button';
import { Heart } from 'lucide-react';
import { BackgroundHearts } from './BackgroundHearts';

interface SurveyQuestionProps {
  question: string;
  options: string[];
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
}

export function SurveyQuestion({ 
  question, 
  options, 
  questionNumber, 
  totalQuestions, 
  onAnswer 
}: SurveyQuestionProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <BackgroundHearts />
      <div className="max-w-2xl w-full animate-fade-in relative z-10">
        <div className="mb-6">
          <div className="flex items-center gap-2 justify-center mb-4">
            <span className="text-purple-600">
              Question {questionNumber} of {totalQuestions}
            </span>
            <Heart className="w-4 h-4 text-pink-500" fill="currentColor" />
          </div>
          <div className="w-full bg-white/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border-2 border-pink-200">
          <h2 className="text-pink-600 mb-8 text-center">
            {question}
          </h2>

          <div className="grid gap-4">
            {options.map((option, index) => (
              <Button
                key={index}
                onClick={() => onAnswer(option)}
                className="w-full py-6 bg-white border-2 border-purple-200 hover:border-pink-400 hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 text-purple-700 hover:text-purple-900 transition-all duration-300 transform hover:scale-105"
                variant="outline"
              >
                {option}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}