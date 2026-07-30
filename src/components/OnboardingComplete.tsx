import React from 'react';
import { CheckCircle2, ChevronRight, Check } from 'lucide-react';

export function OnboardingComplete() {
  return (
    <div className="flex-1 flex flex-col items-center py-20 px-4 sm:px-6">
      {/* Icon */}
      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 text-[#22c55e]">
        <CheckCircle2 className="w-7 h-7" strokeWidth={2} />
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-slate-900 mb-4 text-center">
        You're all set!
      </h1>
      <p className="text-slate-600 text-center max-w-md mb-10 text-base leading-relaxed">
        Your financial information and documents have been submitted successfully. Your planner will review everything and reach out if any additional information is needed.
      </p>

      {/* Status Box */}
      <div className="w-full max-w-[600px] bg-[#FAFAFA] rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#22c55e]" />
          <span className="text-slate-700 font-medium">Data Sheet submitted</span>
        </div>
        <span className="text-sm font-semibold text-[#22c55e] bg-[#ecfdf5] px-3 py-1 rounded-full">Submitted</span>
      </div>

      {/* Actions */}
      <button 
        onClick={() => {}}
        className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#376FE6] hover:bg-[#2d5abd] text-white font-semibold transition-colors focus:outline-none focus:ring-4 focus:ring-[#376FE6]/20 mb-6"
      >
        Go to the app
        <ChevronRight className="w-5 h-5" />
      </button>

      <p className="text-sm text-slate-500 text-center">
        You can also safely close this tab.
      </p>
    </div>
  );
}
