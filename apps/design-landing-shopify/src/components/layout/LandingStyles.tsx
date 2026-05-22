export function LandingStyles() {
  return (
    <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@200;300;400;500;600&display=swap');

        .font-serif {
          font-family: 'Cormorant Garamond', serif;
        }
        .font-sans {
          font-family: 'Inter', sans-serif;
        }

        @keyframes orbit-cw {
          100% { transform: rotate(360deg); }
        }
        @keyframes orbit-ccw {
          100% { transform: rotate(-360deg); }
        }
        @keyframes divine-pulse {
          0%, 100% { opacity: 0.25; transform: scale(1); filter: blur(50px); }
          50% { opacity: 0.5; transform: scale(1.25); filter: blur(65px); }
        }
        @keyframes emerge-divine {
          0%   { transform: translateY(100px) scale(0.92); filter: brightness(0.35) blur(4px); opacity: 0; }
          40%  { transform: translateY(-8px) scale(1.02); filter: brightness(1.2) blur(0px); opacity: 1; }
          70%  { transform: translateY(4px) scale(0.99); filter: brightness(1.1) blur(0px); opacity: 1; }
          100% { transform: translateY(0px) scale(1); filter: brightness(1) blur(0px); opacity: 1; }
        }
        @keyframes emerge-glow {
          0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.6); }
          30%  { opacity: 0.7; transform: translate(-50%, -50%) scale(1.3); }
          60%  { opacity: 0.3; transform: translate(-50%, -50%) scale(0.9); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1); }
        }
        .animate-emerge-divine {
          animation: emerge-divine 1.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-play-state: paused;
        }
        .animate-emerge-glow {
          animation: emerge-glow 1.8s ease-out forwards;
          animation-play-state: paused;
        }
        .reveal-section.is-revealed .animate-emerge-divine,
        .reveal-section.is-revealed .animate-emerge-glow {
          animation-play-state: running;
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px) rotate(90deg); }
          50% { transform: translateY(8px) rotate(90deg); }
        }

        @keyframes float-rotate-left {
          0%, 100% { transform: translateY(0px) rotate(-1.5deg); }
          50% { transform: translateY(-16px) rotate(1.5deg); }
        }

        @keyframes float-rotate-right {
          0%, 100% { transform: translateY(0px) rotate(2deg); }
          50% { transform: translateY(-20px) rotate(-1.5deg); }
        }

        .animate-divine { animation: divine-pulse 12s ease-in-out infinite; }
        .animate-orbit-cw { animation: orbit-cw 70s linear infinite; }
        .animate-orbit-ccw { animation: orbit-ccw 90s linear infinite; }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        .animate-float-rotate-left { animation: float-rotate-left 6s ease-in-out infinite; }
        .animate-float-rotate-right { animation: float-rotate-right 7.5s ease-in-out infinite; }

        @keyframes island-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        .animate-island-float {
          animation: island-float ease-in-out infinite;
        }

        .glass-panel {
          background: linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.005) 100%);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid rgba(255,255,255,0.06);
          box-shadow: 0 40px 80px -20px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.1);
        }

        .reveal-section .reveal-item {
          opacity: 0;
          transition: opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1), transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: opacity, transform;
        }
        .reveal-section:not(.is-revealed) .reveal-up { transform: translateY(50px); }
        .reveal-section:not(.is-revealed) .reveal-down { transform: translateY(-50px); }
        .reveal-section:not(.is-revealed) .reveal-left { transform: translateX(-120px); }
        .reveal-section:not(.is-revealed) .reveal-right { transform: translateX(120px); }
        .reveal-section:not(.is-revealed) .reveal-scale-up { transform: scale(1.04); }

        .reveal-section.is-revealed .reveal-item {
          opacity: 1;
          transform: translate(0, 0) scale(1) !important;
        }

        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }
        .delay-400 { transition-delay: 400ms; }
        .delay-500 { transition-delay: 500ms; }
        .delay-600 { transition-delay: 600ms; }
        .delay-700 { transition-delay: 700ms; }
        .delay-800 { transition-delay: 800ms; }
        .delay-900 { transition-delay: 900ms; }
      `}</style>
  );
}
