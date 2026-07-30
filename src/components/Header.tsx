import React from 'react';
import { Logo } from './Logo';

export function Header({ step = 0, onStepClick }: { step?: number, onStepClick?: (step: number) => void }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white sticky top-0 z-10">
      <Logo />
      
      {/* Progress Bar */}
      <div className="flex gap-1 items-center">
        {Array.from({ length: 9 }).map((_, index) => {
          let bgColor = 'bg-slate-100';
          if (step > index || step === 8) bgColor = 'bg-[#22c55e]';
          else if (step === index) bgColor = 'bg-[#376FE6]';

          return (
            <button
              key={index}
              onClick={() => onStepClick?.(index)}
              className="p-1 group focus:outline-none cursor-pointer"
              aria-label={`Go to step ${index + 1}`}
              disabled={step === 8}
            >
              <div className={`h-1.5 w-6 rounded-full transition-colors group-hover:opacity-70 ${bgColor}`}></div>
            </button>
          );
        })}
      </div>

      {step !== 8 ? (
        <button className="text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors">
          Save & exit
        </button>
      ) : (
        <div className="w-[84px]" /> /* Placeholder to keep centering */
      )}
    </header>
  );
}
