import { useState } from 'react';
import { EmailInput } from './components/EmailInput';
import { WelcomeGreeting } from './components/WelcomeGreeting';
import { SurveyQuestion } from './components/SurveyQuestion';
import { LoveQuestion } from './components/LoveQuestion';
import { Celebration } from './components/Celebration';

const questions = [
  {
    id: 1,
    question: "How was your day?",
    options: ["Amazing!", "Pretty good", "It was okay", "Could be better"]
  },
  {
    id: 2,
    question: "What made you smile today?",
    options: ["Something funny", "A sweet memory", "Talking to someone special", "Just feeling good"]
  },
  {
    id: 3,
    question: "How are you feeling right now?",
    options: ["Curious", "Happy", "Relaxed", "Excited"]
  },
  {
    id: 4,
    question: "What's your favorite thing about surprises?",
    options: ["The excitement", "The thoughtfulness", "The mystery", "Everything!"]
  }
];

export default function App() {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState('');
  const [answers, setAnswers] = useState<string[]>([]);

  const handleEmailSubmit = (emailAddress: string) => {
    setEmail(emailAddress);
    setStep(1);
  };

  const handleWelcomeContinue = () => {
    setStep(2);
  };

  const handleAnswer = (answer: string) => {
    setAnswers([...answers, answer]);
    if (step < 6) {
      setStep(step + 1);
    }
  };

  const handleLoveAnswer = () => {
    setStep(7);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200">
      {step === 0 && <EmailInput onSubmit={handleEmailSubmit} />}
      {step === 1 && <WelcomeGreeting onContinue={handleWelcomeContinue} />}
      {step >= 2 && step <= 5 && (
        <SurveyQuestion
          question={questions[step - 2].question}
          options={questions[step - 2].options}
          questionNumber={step - 1}
          totalQuestions={5}
          onAnswer={handleAnswer}
        />
      )}
      {step === 6 && <LoveQuestion onYes={handleLoveAnswer} />}
      {step === 7 && <Celebration email={email} />}
    </div>
  );
}
