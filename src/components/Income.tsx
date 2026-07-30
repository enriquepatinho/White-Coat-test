import React, { useState } from 'react';
import { Coins, ChevronDown, ChevronUp, Plus, ChevronLeft, ChevronRight, Trash2, Banknote } from 'lucide-react';

interface IncomeEntry {
  id: number;
  open: boolean;
  source: string;
  type: string;
  annualAmount: string;
  owner: string;
}

export function Income({ onNext, onBack }: { onNext: () => void, onBack: () => void }) {
  const [incomes, setIncomes] = useState<IncomeEntry[]>([
    { id: 1, open: true, source: '', type: '', annualAmount: '', owner: '' }
  ]);

  const addIncome = () => {
    const nextId = incomes.length > 0 ? Math.max(...incomes.map(i => i.id)) + 1 : 1;
    setIncomes([...incomes.map(i => ({ ...i, open: false })), { id: nextId, open: true, source: '', type: '', annualAmount: '', owner: '' }]);
  };

  const toggleIncome = (id: number) => {
    setIncomes(incomes.map(i => i.id === id ? { ...i, open: !i.open } : { ...i, open: false }));
  };

  const removeIncome = (id: number) => {
    setIncomes(incomes.filter(i => i.id !== id));
  };

  const updateIncome = (id: number, field: keyof IncomeEntry, value: string) => {
    setIncomes(incomes.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const handleAmountChange = (id: number, value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');
    const formatted = numericValue ? new Intl.NumberFormat('en-US').format(parseInt(numericValue, 10)) : '';
    updateIncome(id, 'annualAmount', formatted);
  };

  const getSubtitle = (income: IncomeEntry) => {
    const parts = [];
    if (income.owner) parts.push(income.owner);
    if (income.source) parts.push(income.source);
    if (income.type) parts.push(income.type);
    if (income.annualAmount) parts.push(`$${income.annualAmount}/year`);
    
    return parts.join(' · ');
  };

  return (
    <div className="flex-1 flex flex-col items-center py-10 px-4 sm:px-6 pb-32">
      {/* Icon */}
      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4 text-[#376FE6]">
        <Banknote className="w-6 h-6" strokeWidth={1.5} />
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-slate-900 mb-10">
        STEP 2: Income
      </h1>

      <div className="w-full max-w-[800px] space-y-6">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#376FE6]">
              <Banknote className="w-5 h-5" strokeWidth={2} />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Income</h2>
          </div>

          <div className="space-y-4">
            {incomes.map((income, index) => (
              <div key={income.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                <button 
                  onClick={() => toggleIncome(income.id)}
                  className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] hover:bg-slate-100 transition-colors text-left"
                >
                  <div>
                    <span className="font-semibold text-slate-900 text-sm block">Income {index + 1}</span>
                    {!income.open && getSubtitle(income) && (
                      <span className="text-xs font-semibold text-slate-500 mt-1 block">{getSubtitle(income)}</span>
                    )}
                  </div>
                  {income.open ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>
                {income.open && (
                  <div className="p-4 sm:p-5 bg-white border-t border-slate-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Source <span className="text-red-500">*</span></label>
                        <input 
                          type="text" 
                          placeholder="e.g., My salary" 
                          value={income.source}
                          onChange={(e) => updateIncome(income.id, 'source', e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Type <span className="text-red-500">*</span></label>
                        <div className="relative">
                          <select 
                            value={income.type}
                            onChange={(e) => updateIncome(income.id, 'type', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${income.type ? 'text-slate-900' : 'text-slate-400'}`}
                          >
                            <option value="" disabled hidden>Select one option</option>
                            <option value="Salary">Salary</option>
                            <option value="Bonus">Bonus</option>
                            <option value="Dividends">Dividends</option>
                            <option value="Other">Other</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Annual Amount <span className="text-red-500">*</span></label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="text-slate-400 font-medium">$</span>
                          </div>
                          <input 
                            type="text" 
                            placeholder="0" 
                            value={income.annualAmount}
                            onChange={(e) => handleAmountChange(income.id, e.target.value)}
                            className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Owner <span className="text-red-500">*</span></label>
                        <div className="relative">
                          <select 
                            value={income.owner}
                            onChange={(e) => updateIncome(income.id, 'owner', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${income.owner ? 'text-slate-900' : 'text-slate-400'}`}
                          >
                            <option value="" disabled hidden>Select one option</option>
                            <option value="Client 1">Client 1</option>
                            <option value="Client 2">Client 2</option>
                            <option value="Joint">Joint</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                    {incomes.length > 0 && (
                      <div className="mt-5 pt-5 border-t border-slate-100 flex justify-start">
                        <button 
                          onClick={() => removeIncome(income.id)}
                          className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove income
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            <button 
              onClick={addIncome}
              className="flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors py-2"
            >
              <Plus className="w-4 h-4" />
              Add Income
            </button>
          </div>
        </section>

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-4px_10px_-1px_rgba(0,0,0,0.05)] p-4 px-6 z-20 flex justify-center">
          <div className="w-full max-w-[800px] flex items-center justify-between">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-200"
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
            <button 
              onClick={onNext}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#376FE6] hover:bg-[#2d5abd] text-white font-semibold transition-colors focus:outline-none focus:ring-4 focus:ring-[#376FE6]/20"
            >
              Continue
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
