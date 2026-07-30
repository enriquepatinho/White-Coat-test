import React, { useState } from 'react';
import { FileUp, ChevronLeft, ChevronRight, X } from 'lucide-react';

type DocStatus = 'pending' | 'uploaded' | 'not-applicable';

interface DocumentItem {
  id: string;
  title: string;
  section: string;
  status: DocStatus;
  filename?: string;
}

const initialItems: Omit<DocumentItem, 'status' | 'filename'>[] = [
  { id: 'tax-return', title: 'Most Recent Tax Return', section: 'INCOME & TAXES' },
  { id: 'pay-stub', title: 'Most Recent Pay Stub(s)', section: 'INCOME & TAXES' },
  { id: 'mortgage', title: 'Most Recent Mortgage Statement', section: 'HOME & DEBT' },
  { id: 'student-loan', title: 'Most Recent Student Loan Statement(s)', section: 'HOME & DEBT' },
  { id: 'other-debt', title: 'Most Recent Statement(s) for any outstanding debt or additional loans (i.e, car loan, credit card)', section: 'HOME & DEBT' },
  { id: '529', title: 'Most Recent College Savings Plan (529) Statement(s)', section: 'INVESTMENTS & SAVINGS' },
  { id: '401k', title: 'Most Recent Work Retirement Plan (401k/403b/457) Statement(s)', section: 'INVESTMENTS & SAVINGS' },
  { id: '401k-choices', title: 'List of Investment Choices in Work Retirement Plan (401k/403b/457)', section: 'INVESTMENTS & SAVINGS' },
  { id: 'hsa', title: 'Most Recent HSA Statement and List of HSA Investment Choices', section: 'INVESTMENTS & SAVINGS' },
  { id: 'ira', title: 'Most Recent IRA Statement(s)', section: 'INVESTMENTS & SAVINGS' },
  { id: 'taxable', title: 'Most Recent Nonretirement/Taxable Account Statement(s)', section: 'INVESTMENTS & SAVINGS' },
  { id: 'other-invest', title: 'Most Recent Statement(s) on Other Investments (e.g., variable universal life policy)', section: 'INVESTMENTS & SAVINGS' },
  { id: 'bank', title: 'Most Recent Bank Statement(s) (i.e., checking account, savings account)', section: 'INVESTMENTS & SAVINGS' },
  { id: 'benefits', title: 'Benefits Enrollment Guide', section: 'BENEFITS & ESTATE' },
  { id: 'estate', title: 'Estate Planning Documents', section: 'BENEFITS & ESTATE' },
];

const sections = [
  'INCOME & TAXES',
  'HOME & DEBT',
  'INVESTMENTS & SAVINGS',
  'BENEFITS & ESTATE'
];

export function DocumentChecklist({ onNext, onBack }: { onNext: () => void, onBack: () => void }) {
  const [items, setItems] = useState<DocumentItem[]>(
    initialItems.map(item => ({ ...item, status: 'pending' as DocStatus, filename: '' }))
  );
  const [showError, setShowError] = useState(false);

  const handleUpload = (id: string) => {
    // Fake upload
    setItems(items.map(i => i.id === id ? { ...i, status: 'uploaded', filename: 'document.pdf' } : i));
    if (showError && reviewedCount + 1 === items.length) setShowError(false);
  };

  const handleNotApplicable = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, status: 'not-applicable', filename: '' } : i));
    if (showError && reviewedCount + 1 === items.length) setShowError(false);
  };

  const handleUndo = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, status: 'pending', filename: '' } : i));
  };

  const handleRemove = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, status: 'pending', filename: '' } : i));
  };

  const reviewedCount = items.filter(i => i.status !== 'pending').length;
  const isFullyReviewed = reviewedCount === items.length;

  return (
    <div className="flex-1 flex flex-col items-center py-10 px-4 sm:px-6 pb-32">
      {/* Icon */}
      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4 text-[#376FE6]">
        <FileUp className="w-6 h-6" strokeWidth={1.5} text-slate-800 />
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-slate-900 mb-2 text-center">
        Document Checklist
      </h1>
      <p className="text-slate-500 mb-10 text-sm text-center">
        Please redact any personal information (e.g., account numbers)
      </p>

      <div className="w-full max-w-[900px]">
        <div className="bg-[#FAFAFA] rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
          {/* Header */}
          <div className="border-b border-slate-200 bg-[#FAFAFA]">
            <div className="flex items-center justify-between px-6 sm:px-8 py-6">
              <h2 className="text-base font-bold text-slate-900">Documents to Send (If Relevant)</h2>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 sm:px-8 pb-10">
            {sections.map((section, idx) => {
              const sectionItems = items.filter(i => i.section === section);
              if (sectionItems.length === 0) return null;

              return (
                <div key={section} className={idx > 0 ? "mt-10 pt-10 border-t border-slate-200/60" : "mt-8"}>
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">
                    {section}
                  </h3>
                  
                  <div className="flex flex-col gap-6">
                    {sectionItems.map(item => (
                      <div key={item.id} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className={`mt-2 w-2 h-2 rounded-full shrink-0 ${item.status === 'uploaded' ? 'bg-[#22c55e]' : 'bg-slate-300'}`} />
                          <div className="flex flex-col">
                            <span className={`text-sm font-semibold ${item.status === 'not-applicable' ? 'text-slate-400' : 'text-slate-700'}`}>
                              {item.title}
                            </span>
                            <span className={`text-[13px] mt-0.5 ${item.status === 'uploaded' ? 'text-[#22c55e] font-medium' : 'text-slate-400'}`}>
                              {item.status === 'uploaded' 
                                ? `${item.filename} • Uploaded` 
                                : item.status === 'not-applicable' 
                                  ? 'Not applicable' 
                                  : 'No file uploaded'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-sm font-semibold ml-6 sm:ml-0 shrink-0">
                          {item.status === 'pending' && (
                            <>
                              <button onClick={() => handleNotApplicable(item.id)} className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">
                                Mark as not applicable
                              </button>
                              <button onClick={() => handleUpload(item.id)} className="flex items-center gap-2 px-4 py-2 bg-[#376FE6] hover:bg-[#2d5abd] text-white rounded-lg transition-colors">
                                <FileUp className="w-4 h-4" />
                                Upload
                              </button>
                            </>
                          )}
                          {item.status === 'not-applicable' && (
                            <button onClick={() => handleUndo(item.id)} className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">
                              Undo
                            </button>
                          )}
                          {item.status === 'uploaded' && (
                            <>
                              <button onClick={() => handleRemove(item.id)} className="flex items-center gap-1.5 px-3 py-2 text-red-500 hover:text-red-600 transition-colors">
                                <X className="w-4 h-4" />
                                Remove
                              </button>
                              <button onClick={() => handleUpload(item.id)} className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">
                                Replace
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-4px_10px_-1px_rgba(0,0,0,0.05)] p-4 px-6 z-20 flex justify-center">
        <div className="w-full max-w-[900px] flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-200"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          
          <div className="hidden sm:flex flex-col items-center flex-1 mx-8 max-w-[400px]">
            <span className="text-sm font-bold text-slate-900 mb-2">{reviewedCount} of {items.length} reviewed</span>
            <div className="w-full h-2 bg-slate-200 overflow-hidden rounded-full mb-1">
              <div 
                className="h-full bg-[#376FE6] transition-all duration-500 ease-out rounded-full"
                style={{ width: `${Math.round((reviewedCount / items.length) * 100)}%` }}
              />
            </div>
            {showError && !isFullyReviewed && (
              <p className="text-[13px] text-red-500 text-center mt-2 px-4 leading-relaxed">
                Please review each document before continuing. Upload it if applicable, or <strong className="font-bold">mark it as Not applicable</strong> if you don't have it.
              </p>
            )}
          </div>

          <button 
            onClick={() => {
              if (isFullyReviewed) {
                onNext();
              } else {
                setShowError(true);
              }
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors focus:outline-none focus:ring-4 focus:ring-[#376FE6]/20 ${isFullyReviewed ? 'bg-[#376FE6] hover:bg-[#2d5abd] text-white' : 'bg-[#EDF3FE] text-[#91B5F9]'}`}
          >
            Continue
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
