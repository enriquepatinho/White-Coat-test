import React, { useState } from 'react';
import { Receipt, ChevronLeft, ChevronRight, Plus, Trash2, Calculator, GraduationCap, ChevronDown } from 'lucide-react';

interface Expense {
  id: number;
  name: string;
  monthly: string;
  annual: string;
  isCustom?: boolean;
}

const defaultFixedExpenses = [
  'Mortgage – Principal and Interest',
  'Homeowner\'s Insurance',
  'Property Taxes',
  'Rent (if Don\'t Own)',
  'Utilities',
  'Internet/TV/Subscriptions',
  'Phone/Cell Phone',
  'Housekeeping',
  'Lawn Care',
  'Gym/Health Club',
  'Childcare/Tuition',
  'Kids Activities',
  'Car Payment',
  'Student Loan Payments',
  'Term Life Insurance',
  'Disability Insurance',
  'Car Insurance'
].map((name, index) => ({ id: index + 1, name, monthly: '', annual: '', isCustom: false }));

const defaultVariableExpenses = [
  'Groceries',
  'Dining Out',
  'Entertainment',
  'Clothing',
  'Personal Care',
  'Gas/Fuel',
  'Pet Care'
].map((name, index) => ({ id: index + 100, name, monthly: '', annual: '', isCustom: false }));

const defaultEpisodicExpenses = [
  'Travel/Vacations',
  'Gifts',
  'Home Maintenance',
  'Car Maintenance',
  'Medical/Dental'
].map((name, index) => ({ id: index + 200, name, monthly: '', annual: '', isCustom: false }));


export function Expenses({ onNext, onBack }: { onNext: () => void, onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'fixed' | 'variable' | 'episodic'>('fixed');
  
  const [fixedExpenses, setFixedExpenses] = useState<Expense[]>(defaultFixedExpenses);
  const [variableExpenses, setVariableExpenses] = useState<Expense[]>(defaultVariableExpenses);
  const [episodicExpenses, setEpisodicExpenses] = useState<Expense[]>(defaultEpisodicExpenses);

  const currentExpenses = activeTab === 'fixed' ? fixedExpenses : activeTab === 'variable' ? variableExpenses : episodicExpenses;
  const setCurrentExpenses = activeTab === 'fixed' ? setFixedExpenses : activeTab === 'variable' ? setVariableExpenses : setEpisodicExpenses;

  // Car Replacement Calculator State
  const [carsInFamily, setCarsInFamily] = useState('2');
  const [replacementCycle, setReplacementCycle] = useState('10');
  const [expectedCost, setExpectedCost] = useState('50000');

  const carAnnualSavings = (parseInt(carsInFamily || '0') * parseInt(expectedCost.replace(/[^\d]/g, '') || '0')) / parseInt(replacementCycle || '1');
  const carMonthlySavings = carAnnualSavings / 12;

  // College Savings State
  const [collegeType, setCollegeType] = useState('');
  const [percentageCovered, setPercentageCovered] = useState('0');

  const handleAmountChange = (id: number, field: 'monthly' | 'annual', value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');
    const formatted = numericValue ? new Intl.NumberFormat('en-US').format(parseInt(numericValue, 10)) : '';
    
    setCurrentExpenses(prev => prev.map(e => {
      if (e.id === id) {
        // Auto calculate the other field if possible
        let otherField = field === 'monthly' ? 'annual' : 'monthly';
        let otherValue = e[otherField as keyof Expense] as string;
        
        if (numericValue) {
            const num = parseInt(numericValue, 10);
            if (field === 'monthly') {
                otherValue = new Intl.NumberFormat('en-US').format(num * 12);
            } else {
                otherValue = new Intl.NumberFormat('en-US').format(Math.round(num / 12));
            }
        } else {
            otherValue = '';
        }

        return { ...e, [field]: formatted, [otherField]: otherValue };
      }
      return e;
    }));
  };

  const handleNameChange = (id: number, value: string) => {
    setCurrentExpenses(prev => prev.map(e => e.id === id ? { ...e, name: value } : e));
  };

  const addExpense = () => {
    const nextId = currentExpenses.length > 0 ? Math.max(...currentExpenses.map(e => e.id)) + 1 : (activeTab === 'fixed' ? 1 : activeTab === 'variable' ? 100 : 200);
    setCurrentExpenses([...currentExpenses, { id: nextId, name: '', monthly: '', annual: '', isCustom: true }]);
  };

  const removeExpense = (id: number) => {
    setCurrentExpenses(prev => prev.filter(e => e.id !== id));
  };

  const calculateTotal = (field: 'monthly' | 'annual') => {
    return currentExpenses.reduce((sum, e) => {
      const val = parseInt(e[field].replace(/[^\d]/g, '') || '0', 10);
      return sum + val;
    }, 0);
  };

  const handleContinue = () => {
    if (activeTab === 'fixed') setActiveTab('variable');
    else if (activeTab === 'variable') setActiveTab('episodic');
    else onNext();
  };

  const handleBack = () => {
    if (activeTab === 'episodic') setActiveTab('variable');
    else if (activeTab === 'variable') setActiveTab('fixed');
    else onBack();
  };

  const tabs = [
    { id: 'fixed', label: 'Fixed', num: 1 },
    { id: 'variable', label: 'Variable', num: 2 },
    { id: 'episodic', label: 'Episodic', num: 3 }
  ];

  return (
    <div className="flex-1 flex flex-col items-center py-10 px-4 sm:px-6 pb-32">
      {/* Icon */}
      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4 text-[#376FE6]">
        <Receipt className="w-6 h-6" strokeWidth={1.5} />
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Expenses
      </h1>
      <p className="text-slate-500 mb-10 text-sm">Breakdown of monthly spending.</p>

      <div className="w-full max-w-[800px]">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          
          {/* Tabs */}
          <div className="flex border-b border-slate-100 px-6 pt-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 pb-4 flex justify-center items-center gap-2 text-sm font-semibold transition-colors relative ${activeTab === tab.id ? 'text-[#376FE6]' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${activeTab === tab.id ? 'bg-[#376FE6] text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {tab.num}
                </span>
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#376FE6] rounded-t-full" />
                )}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            <h2 className="text-lg font-bold text-slate-900 mb-6 capitalize">{activeTab} Expenses</h2>

            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 mb-4 text-xs font-semibold text-slate-500 px-2">
              <div className="col-span-12 sm:col-span-6">Expense</div>
              <div className="col-span-6 sm:col-span-3">Monthly</div>
              <div className="col-span-6 sm:col-span-3">Annual</div>
            </div>

            {/* Expenses List */}
            <div className="space-y-3 mb-6">
              {currentExpenses.map((expense) => (
                <div key={expense.id} className="grid grid-cols-12 gap-4 items-center group">
                  <div className="col-span-12 sm:col-span-6 flex items-center gap-2">
                    {expense.isCustom ? (
                      <>
                        <input
                          type="text"
                          placeholder="Expense name"
                          value={expense.name}
                          onChange={(e) => handleNameChange(expense.id, e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all text-slate-900 text-sm"
                        />
                        <button onClick={() => removeExpense(expense.id)} className="text-slate-300 hover:text-red-500 transition-colors p-2 hidden group-hover:block">
                            <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <span className="text-sm text-slate-700 font-medium px-2 py-2.5">{expense.name}</span>
                    )}
                  </div>
                  <div className="col-span-6 sm:col-span-3 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-slate-400 font-medium text-sm">$</span>
                    </div>
                    <input
                      type="text"
                      placeholder="0"
                      value={expense.monthly}
                      onChange={(e) => handleAmountChange(expense.id, 'monthly', e.target.value)}
                      className="w-full pl-7 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 text-sm bg-white"
                    />
                  </div>
                  <div className="col-span-6 sm:col-span-3 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-slate-400 font-medium text-sm">$</span>
                    </div>
                    <input
                      type="text"
                      placeholder="0"
                      value={expense.annual}
                      onChange={(e) => handleAmountChange(expense.id, 'annual', e.target.value)}
                      className="w-full pl-7 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 text-sm bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={addExpense}
              className="flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors py-2 mb-8"
            >
              <Plus className="w-4 h-4" />
              Add Expense
            </button>

            {activeTab === 'episodic' && (
              <div className="space-y-6 mb-8 border-t border-slate-100 pt-8 mt-4">
                {/* Car Replacement Calculator */}
                <div className="border border-slate-200 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                      <Calculator className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Car Replacement Calculator</h3>
                  </div>
                  <p className="text-sm text-slate-500 mb-6">Estimate the annual amount the household should set aside for future car replacements.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-900">Number of Cars in Family</label>
                      <input 
                        type="text" 
                        value={carsInFamily}
                        onChange={(e) => setCarsInFamily(e.target.value.replace(/[^\d]/g, ''))}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all text-slate-900 bg-white" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-900">Average Replacement Cycle in Years</label>
                      <input 
                        type="text" 
                        value={replacementCycle}
                        onChange={(e) => setReplacementCycle(e.target.value.replace(/[^\d]/g, ''))}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all text-slate-900 bg-white" 
                      />
                      <p className="text-[11px] text-slate-500">How long will the household keep each car?</p>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-900">Expected Cost per Replacement Car</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <span className="text-slate-400 font-medium">$</span>
                        </div>
                        <input 
                          type="text" 
                          value={expectedCost ? new Intl.NumberFormat('en-US').format(parseInt(expectedCost, 10)) : ''}
                          onChange={(e) => setExpectedCost(e.target.value.replace(/[^\d]/g, ''))}
                          className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all text-slate-900 bg-white" 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#EBF1FF] rounded-xl p-4 flex items-center justify-between border border-[#D1E0FF] mb-4">
                    <div>
                      <div className="text-sm font-semibold text-[#376FE6] mb-0.5">Implied Annual Savings Needed</div>
                      <div className="text-sm text-slate-600">Estimated Monthly Savings</div>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-bold text-[#376FE6] mb-0.5">${new Intl.NumberFormat('en-US').format(Math.round(carAnnualSavings)) || '0'}/yr</div>
                      <div className="text-sm text-slate-600">${new Intl.NumberFormat('en-US').format(Math.round(carMonthlySavings)) || '0'}/mo</div>
                    </div>
                  </div>
                  
                  <p className="text-[12px] text-slate-500">Use this estimate as a reference when adding or updating a car-related episodic expense above.</p>
                </div>

                {/* College Savings */}
                <div className="border border-slate-200 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">College Savings</h3>
                  </div>
                  <p className="text-sm text-slate-500 mb-6">Estimate the annual amount the household should set aside for future college expenses.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-900">Public or Private</label>
                      <div className="relative">
                        <select 
                          value={collegeType}
                          onChange={(e) => setCollegeType(e.target.value)}
                          className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${collegeType ? 'text-slate-900' : 'text-slate-400'}`}
                        >
                          <option value="" disabled hidden>Select a option</option>
                          <option value="Public">Public</option>
                          <option value="Private">Private</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <ChevronDown className="h-4 w-4 text-slate-400" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-900">Percentage Covered</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          value={percentageCovered}
                          onChange={(e) => {
                             let val = e.target.value.replace(/[^\d]/g, '');
                             if (parseInt(val) > 100) val = '100';
                             setPercentageCovered(val);
                          }}
                          className="w-full px-4 py-2.5 pr-8 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all text-slate-900 bg-white" 
                        />
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <span className="text-slate-400 font-medium">%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Totals */}
            <div className="border-t border-slate-100 pt-6">
              <div className="grid grid-cols-12 gap-4 items-center px-2">
                <div className="col-span-12 sm:col-span-6 font-bold text-slate-900 text-sm capitalize">
                  Total {activeTab} Expenses
                </div>
                <div className="col-span-6 sm:col-span-3 font-bold text-slate-900 text-sm">
                  ${new Intl.NumberFormat('en-US').format(calculateTotal('monthly')) || '0'}
                </div>
                <div className="col-span-6 sm:col-span-3 font-bold text-slate-900 text-sm">
                  ${new Intl.NumberFormat('en-US').format(calculateTotal('annual')) || '0'}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-4px_10px_-1px_rgba(0,0,0,0.05)] p-4 px-6 z-20 flex justify-center">
          <div className="w-full max-w-[800px] flex items-center justify-between">
            <button 
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-200"
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
            <button 
              onClick={handleContinue}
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
