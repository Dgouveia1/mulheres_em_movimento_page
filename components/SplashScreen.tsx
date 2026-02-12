import React from 'react';
import { BrandIcon } from './Logo';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-brand-50 z-[100] flex flex-col items-center justify-center overflow-hidden">
      {/* Background GIF */}
      <img 
        src="/0212.gif" 
        alt="Loading Background" 
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/85 z-10"></div>
      
      {/* Content */}
      <div className="relative z-20 flex flex-col items-center">
        <div className="relative animate-bounce">
          <BrandIcon className="w-24 h-24 drop-shadow-xl" />
        </div>
        <div className="mt-8 flex flex-col items-center">
          <span className="font-script text-4xl text-brand-600 animate-pulse">Mulheres em Movimento</span>
          <div className="mt-4 w-32 h-1 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-brand-400 to-purple-500 w-1/2 animate-[shimmer_1s_infinite_linear] rounded-full" style={{ backgroundSize: '200% 100%' }}></div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) }
          100% { transform: translateX(200%) }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;