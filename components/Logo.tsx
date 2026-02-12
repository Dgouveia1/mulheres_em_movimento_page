import React from 'react';

export const BrandIcon: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Abstract Head */}
    <circle cx="50" cy="25" r="18" className="fill-brand-500" />
    
    {/* Abstract Body - Left Pink Curve */}
    <path d="M10,40 C30,35 45,55 45,75 C45,95 30,110 25,120 C10,110 -5,80 10,40 Z" className="fill-brand-500" />
    
    {/* Abstract Body - Right Purple Curve */}
    <path d="M90,40 C70,35 55,55 55,75 C55,95 70,110 75,120 C90,110 105,80 90,40 Z" className="fill-purple-600" />
  </svg>
);

export const Logo: React.FC<{ variant?: 'light' | 'dark' }> = ({ variant = 'dark' }) => (
  <div className="flex items-center gap-2 select-none">
    <BrandIcon className="w-10 h-10 md:w-12 md:h-12" />
    <div className="flex flex-col leading-none">
      <span className={`text-[10px] uppercase tracking-[0.2em] font-condensed ${variant === 'light' ? 'text-brand-200' : 'text-gray-500'}`}>Espaço</span>
      <div className="relative">
        <span className={`absolute -top-1 left-0 font-condensed text-3xl font-bold opacity-10 uppercase tracking-tighter ${variant === 'light' ? 'text-white' : 'text-gray-900'}`}>
          Fitness
        </span>
        <span className={`relative font-script text-3xl md:text-4xl ${variant === 'light' ? 'text-white' : 'text-brand-600'}`}>
          Mulher
        </span>
      </div>
    </div>
  </div>
);

export const RunningLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <span className="font-script text-5xl md:text-7xl text-brand-500 relative z-10">Running</span>
    <span className="text-gray-500 text-sm tracking-widest uppercase font-condensed -mt-2">Mulheres em Movimento</span>
  </div>
);