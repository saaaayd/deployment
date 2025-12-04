import { useEffect, useState } from 'react';
import { Heart, Mail, Sparkles, PartyPopper } from 'lucide-react';

interface CelebrationProps {
  email: string;
}

export function Celebration({ email }: CelebrationProps) {
  const [showMessage, setShowMessage] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    // Send email when component mounts (after she clicks Yes)
    sendInvitationEmail();
    
    // Show message after a brief delay
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const sendInvitationEmail = async () => {
    try {
      // TODO: Replace this with actual email sending logic
      // For now, this is a placeholder showing the structure
      
      // Example with a backend API:
      // const response = await fetch('/api/send-invitation', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ 
      //     email,
      //     invitationDetails: {
      //       location: 'Capistrano Farm Resort',
      //       message: 'Your personalized camping invitation...'
      //     }
      //   })
      // });
      
      // Simulate email sending
      console.log('Sending invitation email to:', email);
      setEmailSent(true);
    } catch (error) {
      console.error('Error sending email:', error);
    }
  };

  // Create confetti effect
  const confettiColors = ['#ec4899', '#8b5cf6', '#f472b6', '#a78bfa', '#f9a8d4'];
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 3 + Math.random() * 2,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
  }));

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Confetti */}
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-3 h-3 animate-confetti"
          style={{
            left: `${piece.left}%`,
            top: '-20px',
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        />
      ))}

      <div className="max-w-2xl w-full text-center relative z-10">
        <div className="animate-scale-in">
          {/* Hearts animation */}
          <div className="flex justify-center gap-4 mb-8">
            <Heart className="w-16 h-16 text-pink-500 animate-bounce" fill="currentColor" />
            <PartyPopper className="w-16 h-16 text-purple-500 animate-bounce" style={{ animationDelay: '0.1s' }} />
            <Heart className="w-16 h-16 text-pink-500 animate-bounce" fill="currentColor" style={{ animationDelay: '0.2s' }} />
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border-2 border-pink-300">
            <h1 className="text-pink-600 mb-6 animate-pulse">
              Yayyy! I knew it! 💖
            </h1>

            <div className="space-y-6 text-purple-700 mb-8">
              <p className="flex items-center justify-center gap-2">
                <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
                <span>I love you too, so much!</span>
                <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
              </p>

              {showMessage && (
                <div className="animate-fade-in bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-8 border-2 border-purple-300">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <Mail className="w-8 h-8 text-purple-600" />
                    <Sparkles className="w-6 h-6 text-pink-500" />
                  </div>
                  
                  <h3 className="text-purple-700 mb-3">
                    Check your email! 📧
                  </h3>
                  
                  <p className="text-purple-600 mb-4">
                    I've sent a special message to:
                  </p>
                  
                  <p className="text-pink-600 mb-4">
                    {email}
                  </p>
                  
                  <div className="bg-white/80 rounded-xl p-6 text-left">
                    <p className="text-purple-700">
                      <strong>From:</strong> Your Developer 💻💕
                    </p>
                    <p className="text-purple-700 mt-2">
                      <strong>Subject:</strong> A Special Invitation Just For You! 🏕️✨
                    </p>
                    <p className="text-purple-600 mt-4 italic">
                      "Check your inbox for a surprise invitation to Capistrano Farm Resort! 
                      I can't wait to spend this special time with you. 💖"
                    </p>
                  </div>

                  <p className="text-purple-600 mt-6">
                    This is going to be amazing! 🎉
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-center gap-2 mt-8">
              {[...Array(10)].map((_, i) => (
                <Heart
                  key={i}
                  className="w-4 h-4 text-pink-500 animate-pulse"
                  fill="currentColor"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotateZ(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotateZ(720deg);
            opacity: 0;
          }
        }
        
        @keyframes scale-in {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-confetti {
          animation: confetti linear infinite;
        }
        
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}