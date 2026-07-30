import React from 'react';
import { FileSearch, ChevronRight } from 'lucide-react';

export function BeforeYouStart({ onNext }: { onNext?: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12">
      {/* Icon */}
      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6">
        <FileSearch className="w-8 h-8 text-[#376FE6]" strokeWidth={1.5} />
      </div>

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">
        Before you start
      </h1>

      {/* Card */}
      <div className="w-full max-w-[640px] bg-white rounded-2xl shadow-sm border border-slate-100 p-8 sm:p-10 text-left">
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Directions - Please Read First
        </h2>
        
        <div className="space-y-5 text-slate-600 text-[15px] leading-relaxed mb-10">
          <p>
            Please complete each section of this data sheet as thoroughly as possible. The information you provide will be used to create your personalized financial plan.
          </p>
          <p>
            All fields are required unless marked as optional. If you are unsure about a specific entry, provide your best estimate — we will review everything together during your planning session.
          </p>
          <p>
            You can save your progress at any time and return later to complete the form.
          </p>
        </div>

        <div className="flex justify-end">
          <button onClick={onNext} className="bg-[#376FE6] hover:bg-[#2d5abd] text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-2 transition-colors focus:ring-4 focus:ring-[#376FE6]/20 outline-none">
            Get started
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
