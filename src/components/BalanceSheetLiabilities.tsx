import React, { useState } from 'react';
import { Scale, ChevronDown, ChevronUp, Plus, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';

interface Liability {
  id: number;
  open: boolean;
  description: string;
  owner?: string;
  balance?: string;
  interestRate?: string;
  payoffDate?: string;
  
  // Real Estate specific
  purchasePrice?: string;
  amountBorrowed?: string;
  term?: string;
  startDate?: string;
}

export function BalanceSheetLiabilities({ onNext, onBack }: { onNext: () => void, onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'realEstate' | 'autoLoan' | 'studentLoan' | 'creditCards' | 'other'>('realEstate');
  
  const [realEstateLiabilities, setRealEstateLiabilities] = useState<Liability[]>([
    { id: 1, open: true, description: 'Primary Home', purchasePrice: '550,000', amountBorrowed: '440,000', balance: '350,000', interestRate: '5.5', term: '30', startDate: '03/2020' }
  ]);
  const [autoLoanLiabilities, setAutoLoanLiabilities] = useState<Liability[]>([
    { id: 2, open: true, description: '2022 Tesla Model 3', owner: 'David Silva', balance: '28,000', interestRate: '4.9', payoffDate: '06/2027' }
  ]);
  const [studentLoanLiabilities, setStudentLoanLiabilities] = useState<Liability[]>([]);
  const [creditCardLiabilities, setCreditCardLiabilities] = useState<Liability[]>([]);
  const [otherLiabilities, setOtherLiabilities] = useState<Liability[]>([
    { id: 3, open: true, description: 'Practice Loan', owner: 'David Silva', balance: '120,000', interestRate: '6.25', payoffDate: '09/2032' }
  ]);

  const currentLiabilities = 
    activeTab === 'realEstate' ? realEstateLiabilities : 
    activeTab === 'autoLoan' ? autoLoanLiabilities : 
    activeTab === 'studentLoan' ? studentLoanLiabilities : 
    activeTab === 'creditCards' ? creditCardLiabilities :
    otherLiabilities;

  const setCurrentLiabilities = 
    activeTab === 'realEstate' ? setRealEstateLiabilities : 
    activeTab === 'autoLoan' ? setAutoLoanLiabilities : 
    activeTab === 'studentLoan' ? setStudentLoanLiabilities : 
    activeTab === 'creditCards' ? setCreditCardLiabilities :
    setOtherLiabilities;

  const addLiability = () => {
    const nextId = Date.now();
    setCurrentLiabilities([...currentLiabilities.map(l => ({ ...l, open: false })), { id: nextId, open: true, description: '', owner: '', balance: '', interestRate: '', payoffDate: '', purchasePrice: '', amountBorrowed: '', term: '', startDate: '' }]);
  };

  const toggleLiability = (id: number) => {
    setCurrentLiabilities(currentLiabilities.map(l => l.id === id ? { ...l, open: !l.open } : { ...l, open: false }));
  };

  const removeLiability = (id: number) => {
    setCurrentLiabilities(currentLiabilities.filter(l => l.id !== id));
  };

  const updateLiability = (id: number, field: keyof Liability, value: string) => {
    setCurrentLiabilities(currentLiabilities.map(l => l.id === id ? { ...l, [field]: value } : l));
  };

  const handleValueChange = (id: number, field: keyof Liability, value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');
    const formatted = numericValue ? new Intl.NumberFormat('en-US').format(parseInt(numericValue, 10)) : '';
    updateLiability(id, field, formatted);
  };

  const handleDateChange = (id: number, field: keyof Liability, value: string) => {
    let numericValue = value.replace(/\D/g, '');
    if (numericValue.length > 6) numericValue = numericValue.slice(0, 6);
    
    let formatted = numericValue;
    if (numericValue.length > 2) {
      formatted = `${numericValue.slice(0, 2)}/${numericValue.slice(2)}`;
    }
    updateLiability(id, field, formatted);
  };

  const getSubtitle = (liability: Liability) => {
    const parts = [];
    if (liability.owner) parts.push(liability.owner);
    if (liability.balance) parts.push(`$${liability.balance}`);
    return parts.join(' · ');
  };

  const getTitle = (liability: Liability) => {
    return liability.description || 'New Liability';
  };

  const handleContinue = () => {
    if (activeTab === 'realEstate') setActiveTab('autoLoan');
    else if (activeTab === 'autoLoan') setActiveTab('studentLoan');
    else if (activeTab === 'studentLoan') setActiveTab('creditCards');
    else if (activeTab === 'creditCards') setActiveTab('other');
    else onNext();
  };

  const handleBack = () => {
    if (activeTab === 'other') setActiveTab('creditCards');
    else if (activeTab === 'creditCards') setActiveTab('studentLoan');
    else if (activeTab === 'studentLoan') setActiveTab('autoLoan');
    else if (activeTab === 'autoLoan') setActiveTab('realEstate');
    else onBack();
  };

  const tabs = [
    { id: 'realEstate', label: 'Real Estate' },
    { id: 'autoLoan', label: 'Auto Loan' },
    { id: 'studentLoan', label: 'Student Loan' },
    { id: 'creditCards', label: 'Credit Cards' },
    { id: 'other', label: 'Other' }
  ];

  const getEmptyStateText = () => {
    switch (activeTab) {
      case 'realEstate': return 'No real estate liabilities added.';
      case 'autoLoan': return 'No auto loans added.';
      case 'studentLoan': return 'No student loans added.';
      case 'creditCards': return 'No credit cards added.';
      case 'other': return 'No other liabilities added.';
      default: return '';
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center py-10 px-4 sm:px-6 pb-32">
      {/* Icon */}
      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4 text-[#376FE6]">
        <Scale className="w-6 h-6" strokeWidth={1.5} />
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Balance Sheet - Liabilities
      </h1>
      <p className="text-slate-500 mb-10 text-sm">Add your household's assets and liabilities.</p>

      <div className="w-full max-w-[800px]">
        {/* Tabs */}
        <div className="flex border-b border-slate-200 mb-6 overflow-x-auto hide-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 pb-4 text-sm font-semibold transition-colors relative whitespace-nowrap ${activeTab === tab.id ? 'text-[#376FE6]' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#376FE6] rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
          
          {currentLiabilities.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <p className="text-slate-500 text-sm mb-4">{getEmptyStateText()}</p>
              <button 
                onClick={addLiability}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Liability
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {currentLiabilities.map((liability) => (
                <div key={liability.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <button 
                    onClick={() => toggleLiability(liability.id)}
                    className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] hover:bg-slate-100 transition-colors text-left"
                  >
                    <div>
                      <span className="font-semibold text-slate-900 text-sm block">{getTitle(liability)}</span>
                      {!liability.open && getSubtitle(liability) && (
                        <span className="text-xs font-semibold text-slate-500 mt-1 block">{getSubtitle(liability)}</span>
                      )}
                    </div>
                    {liability.open ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>
                  {liability.open && (
                    <div className="p-4 sm:p-5 bg-white border-t border-slate-100 space-y-5">
                      
                      {activeTab === 'realEstate' ? (
                        <>
                          <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700">Description</label>
                            <input 
                              type="text" 
                              placeholder="e.g. Primary Home" 
                              value={liability.description || ''}
                              onChange={(e) => updateLiability(liability.id, 'description', e.target.value)}
                              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                            />
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                              <label className="block text-sm font-medium text-slate-700">Purchase Price</label>
                              <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                  <span className="text-slate-400 font-medium">$</span>
                                </div>
                                <input 
                                  type="text" 
                                  placeholder="0" 
                                  value={liability.purchasePrice || ''}
                                  onChange={(e) => handleValueChange(liability.id, 'purchasePrice', e.target.value)}
                                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                                />
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <label className="block text-sm font-medium text-slate-700">Amount Borrowed</label>
                              <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                  <span className="text-slate-400 font-medium">$</span>
                                </div>
                                <input 
                                  type="text" 
                                  placeholder="0" 
                                  value={liability.amountBorrowed || ''}
                                  onChange={(e) => handleValueChange(liability.id, 'amountBorrowed', e.target.value)}
                                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                                />
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                              <label className="block text-sm font-medium text-slate-700">Current Balance</label>
                              <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                  <span className="text-slate-400 font-medium">$</span>
                                </div>
                                <input 
                                  type="text" 
                                  placeholder="0" 
                                  value={liability.balance || ''}
                                  onChange={(e) => handleValueChange(liability.id, 'balance', e.target.value)}
                                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                                />
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <label className="block text-sm font-medium text-slate-700">Interest Rate</label>
                              <div className="relative">
                                <input 
                                  type="text" 
                                  placeholder="0.0" 
                                  value={liability.interestRate || ''}
                                  onChange={(e) => updateLiability(liability.id, 'interestRate', e.target.value.replace(/[^\d.]/g, ''))}
                                  className="w-full px-4 py-2.5 pr-8 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                                />
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                  <span className="text-slate-400 font-medium">%</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                              <label className="block text-sm font-medium text-slate-700">Term</label>
                              <div className="relative">
                                <input 
                                  type="text" 
                                  placeholder="0" 
                                  value={liability.term || ''}
                                  onChange={(e) => updateLiability(liability.id, 'term', e.target.value.replace(/[^\d]/g, ''))}
                                  className="w-full px-4 py-2.5 pr-12 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                                />
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                  <span className="text-slate-400 font-medium text-sm">years</span>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <label className="block text-sm font-medium text-slate-700">Start Date</label>
                              <input 
                                type="text" 
                                placeholder="MM/YYYY" 
                                value={liability.startDate || ''}
                                onChange={(e) => handleDateChange(liability.id, 'startDate', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                              />
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700">Description</label>
                            <input 
                              type="text" 
                              placeholder="e.g. 2022 Tesla Model 3" 
                              value={liability.description || ''}
                              onChange={(e) => updateLiability(liability.id, 'description', e.target.value)}
                              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700">Owner</label>
                            <div className="relative">
                              <select 
                                value={liability.owner || ''}
                                onChange={(e) => updateLiability(liability.id, 'owner', e.target.value)}
                                className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${liability.owner ? 'text-slate-900' : 'text-slate-400'}`}
                              >
                                <option value="" disabled hidden>Select one option</option>
                                <option value="Client 1">Client 1</option>
                                <option value="Client 2">Client 2</option>
                                <option value="David Silva">David Silva</option>
                                <option value="Joint">Joint</option>
                              </select>
                              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                <ChevronDown className="h-4 w-4 text-slate-400" />
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700">Balance</label>
                            <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span className="text-slate-400 font-medium">$</span>
                              </div>
                              <input 
                                type="text" 
                                placeholder="0" 
                                value={liability.balance || ''}
                                onChange={(e) => handleValueChange(liability.id, 'balance', e.target.value)}
                                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                              />
                            </div>
                          </div>
                          
                          <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700">Interest Rate</label>
                            <div className="relative">
                              <input 
                                type="text" 
                                placeholder="0.0" 
                                value={liability.interestRate || ''}
                                onChange={(e) => updateLiability(liability.id, 'interestRate', e.target.value.replace(/[^\d.]/g, ''))}
                                className="w-full px-4 py-2.5 pr-8 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                              />
                              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                <span className="text-slate-400 font-medium">%</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700">Payoff Date</label>
                            <input 
                              type="text" 
                              placeholder="MM/YYYY" 
                              value={liability.payoffDate || ''}
                              onChange={(e) => handleDateChange(liability.id, 'payoffDate', e.target.value)}
                              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                            />
                          </div>
                        </>
                      )}

                      <div className="mt-5 pt-5 border-t border-slate-100 flex justify-start">
                        <button 
                          onClick={() => removeLiability(liability.id)}
                          className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove Liability
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <button 
                onClick={addLiability}
                className="flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors py-2"
              >
                <Plus className="w-4 h-4" />
                Add Liability
              </button>
            </div>
          )}
        </section>
      </div>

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
  );
}
