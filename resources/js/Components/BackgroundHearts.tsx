import { Heart } from 'lucide-react';

export function BackgroundHearts() {
  // Create multiple hearts with different properties
  const hearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 8 + Math.random() * 6,
    size: 20 + Math.random() * 30,
    opacity: 0.1 + Math.random() * 0.3,
    rotation: Math.random() * 360,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          <Heart
            className="text-pink-400"
            fill="currentColor"
            style={{
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              opacity: heart.opacity,
              transform: `rotate(${heart.rotation}deg)`,
            }}
          />
        </div>
      ))}

      <style>{`
        @keyframes float-heart {
          0% {
            transform: translateY(100vh) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) scale(1.2);
            opacity: 0;
          }
        }
        
        .animate-float-heart {
          animation: float-heart linear infinite;
          bottom: -100px;
        }
      `}</style>
    </div>
  );
}
