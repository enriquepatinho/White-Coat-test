import React, { useState } from 'react';
import { FileBadge, ChevronDown, ChevronUp, Plus, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';

interface LifePolicy {
  id: number;
  open: boolean;
  provider: string;
  insuredPerson: string;
  deathBenefit: string;
  initialTerm: string;
  yearsRemaining: string;
}

interface DisabilityPolicy {
  id: number;
  open: boolean;
  provider: string;
  monthlyBenefit: string;
  ageLimit: string;
  waitPeriod: string;
  workPolicy: boolean;
}

interface LiabilityPolicy {
  id: number;
  open: boolean;
  type: string;
  owner: string;
  provider: string;
  coverage: string;
}

export function ContingencyPlanning({ onNext, onBack }: { onNext: () => void, onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'estate' | 'life' | 'disability' | 'liability'>('estate');
  
  const [hasEstatePlan, setHasEstatePlan] = useState<boolean | null>(true);
  
  const [lifePolicies, setLifePolicies] = useState<LifePolicy[]>([
    { id: 1, open: false, provider: 'Northwestern Mutual', insuredPerson: 'David Silva', deathBenefit: '500,000', initialTerm: '20', yearsRemaining: '15' },
    { id: 2, open: true, provider: 'Prudential', insuredPerson: 'Maria Silva', deathBenefit: '1,000,000', initialTerm: '20', yearsRemaining: '12' }
  ]);

  const [disabilityPolicies, setDisabilityPolicies] = useState<DisabilityPolicy[]>([
    { id: 1, open: true, provider: 'Guardian', monthlyBenefit: '10,000', ageLimit: '65', waitPeriod: '90', workPolicy: true }
  ]);

  const [liabilityPolicies, setLiabilityPolicies] = useState<LiabilityPolicy[]>([
    { id: 1, open: false, type: 'Occurrence', owner: 'Sarah Silva', provider: 'State Farm', coverage: '1,000,000' },
    { id: 2, open: true, type: 'Personal', owner: 'Household', provider: 'Travelers', coverage: '2,000,000' }
  ]);

  // General add/remove/toggle
  const addLifePolicy = () => {
    setLifePolicies([...lifePolicies.map(p => ({ ...p, open: false })), { id: Date.now(), open: true, provider: '', insuredPerson: '', deathBenefit: '', initialTerm: '', yearsRemaining: '' }]);
  };
  const addDisabilityPolicy = () => {
    setDisabilityPolicies([...disabilityPolicies.map(p => ({ ...p, open: false })), { id: Date.now(), open: true, provider: '', monthlyBenefit: '', ageLimit: '', waitPeriod: '', workPolicy: false }]);
  };
  const addLiabilityPolicy = () => {
    setLiabilityPolicies([...liabilityPolicies.map(p => ({ ...p, open: false })), { id: Date.now(), open: true, type: '', owner: '', provider: '', coverage: '' }]);
  };

  const toggleLifePolicy = (id: number) => setLifePolicies(lifePolicies.map(p => p.id === id ? { ...p, open: !p.open } : { ...p, open: false }));
  const toggleDisabilityPolicy = (id: number) => setDisabilityPolicies(disabilityPolicies.map(p => p.id === id ? { ...p, open: !p.open } : { ...p, open: false }));
  const toggleLiabilityPolicy = (id: number) => setLiabilityPolicies(liabilityPolicies.map(p => p.id === id ? { ...p, open: !p.open } : { ...p, open: false }));

  const removeLifePolicy = (id: number) => setLifePolicies(lifePolicies.filter(p => p.id !== id));
  const removeDisabilityPolicy = (id: number) => setDisabilityPolicies(disabilityPolicies.filter(p => p.id !== id));
  const removeLiabilityPolicy = (id: number) => setLiabilityPolicies(liabilityPolicies.filter(p => p.id !== id));

  const updateLifePolicy = (id: number, field: keyof LifePolicy, value: any) => setLifePolicies(lifePolicies.map(p => p.id === id ? { ...p, [field]: value } : p));
  const updateDisabilityPolicy = (id: number, field: keyof DisabilityPolicy, value: any) => setDisabilityPolicies(disabilityPolicies.map(p => p.id === id ? { ...p, [field]: value } : p));
  const updateLiabilityPolicy = (id: number, field: keyof LiabilityPolicy, value: any) => setLiabilityPolicies(liabilityPolicies.map(p => p.id === id ? { ...p, [field]: value } : p));

  const formatCurrency = (val: string) => {
    const numericValue = val.replace(/[^\d]/g, '');
    return numericValue ? new Intl.NumberFormat('en-US').format(parseInt(numericValue, 10)) : '';
  };

  const tabs = [
    { id: 'estate', label: 'Estate Plan' },
    { id: 'life', label: 'Life' },
    { id: 'disability', label: 'Disability' },
    { id: 'liability', label: 'Liability' }
  ];

  const handleContinue = () => {
    if (activeTab === 'estate') setActiveTab('life');
    else if (activeTab === 'life') setActiveTab('disability');
    else if (activeTab === 'disability') setActiveTab('liability');
    else onNext();
  };

  const handleBack = () => {
    if (activeTab === 'liability') setActiveTab('disability');
    else if (activeTab === 'disability') setActiveTab('life');
    else if (activeTab === 'life') setActiveTab('estate');
    else onBack();
  };

  return (
    <div className="flex-1 flex flex-col items-center py-10 px-4 sm:px-6 pb-32">
      {/* Icon */}
      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4 text-[#376FE6]">
        <FileBadge className="w-6 h-6" strokeWidth={1.5} />
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Contingency Planning
      </h1>
      <p className="text-slate-500 mb-10 text-sm">Review your household insurance and estate planning.</p>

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
          
          {activeTab === 'estate' && (
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-4">Have You Established an Estate Plan?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${hasEstatePlan === true ? 'border-[#376FE6] bg-[#F4F7FF]' : 'border-slate-200 hover:border-slate-300'}`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${hasEstatePlan === true ? 'border-[#376FE6]' : 'border-slate-300'}`}>
                    {hasEstatePlan === true && <div className="w-2.5 h-2.5 rounded-full bg-[#376FE6]" />}
                  </div>
                  <input type="radio" className="hidden" checked={hasEstatePlan === true} onChange={() => setHasEstatePlan(true)} />
                  <span className="font-semibold text-slate-900 text-sm">Yes</span>
                </label>
                <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${hasEstatePlan === false ? 'border-[#376FE6] bg-[#F4F7FF]' : 'border-slate-200 hover:border-slate-300'}`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${hasEstatePlan === false ? 'border-[#376FE6]' : 'border-slate-300'}`}>
                    {hasEstatePlan === false && <div className="w-2.5 h-2.5 rounded-full bg-[#376FE6]" />}
                  </div>
                  <input type="radio" className="hidden" checked={hasEstatePlan === false} onChange={() => setHasEstatePlan(false)} />
                  <span className="font-semibold text-slate-900 text-sm">No</span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'life' && (
            <div className="space-y-4">
              {lifePolicies.map(policy => (
                <div key={policy.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <button 
                    onClick={() => toggleLifePolicy(policy.id)}
                    className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] hover:bg-slate-100 transition-colors text-left"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                      <span className="font-semibold text-slate-900 text-sm">{policy.provider || 'New Policy'}</span>
                      {!policy.open && (policy.insuredPerson || policy.deathBenefit) && (
                        <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
                          {policy.insuredPerson} {policy.insuredPerson && policy.deathBenefit && '·'} {policy.deathBenefit && `$${policy.deathBenefit}`}
                        </span>
                      )}
                    </div>
                    {policy.open ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>
                  {policy.open && (
                    <div className="p-4 sm:p-5 bg-white border-t border-slate-100 space-y-5">
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Provider</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Prudential" 
                          value={policy.provider}
                          onChange={(e) => updateLifePolicy(policy.id, 'provider', e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Insured Person</label>
                        <div className="relative">
                          <select 
                            value={policy.insuredPerson}
                            onChange={(e) => updateLifePolicy(policy.id, 'insuredPerson', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${policy.insuredPerson ? 'text-slate-900' : 'text-slate-400'}`}
                          >
                            <option value="" disabled hidden>Select an option</option>
                            <option value="David Silva">David Silva</option>
                            <option value="Maria Silva">Maria Silva</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Death Benefit</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="text-slate-400 font-medium">$</span>
                          </div>
                          <input 
                            type="text" 
                            placeholder="0" 
                            value={policy.deathBenefit}
                            onChange={(e) => updateLifePolicy(policy.id, 'deathBenefit', formatCurrency(e.target.value))}
                            className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Initial Term (years)</label>
                        <input 
                          type="text" 
                          placeholder="0" 
                          value={policy.initialTerm}
                          onChange={(e) => updateLifePolicy(policy.id, 'initialTerm', e.target.value.replace(/[^\d]/g, ''))}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Years Remaining</label>
                        <input 
                          type="text" 
                          placeholder="0" 
                          value={policy.yearsRemaining}
                          onChange={(e) => updateLifePolicy(policy.id, 'yearsRemaining', e.target.value.replace(/[^\d]/g, ''))}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                        />
                      </div>

                      <div className="mt-5 pt-5 border-t border-slate-100 flex justify-start">
                        <button 
                          onClick={() => removeLifePolicy(policy.id)}
                          className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove Policy
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <button 
                onClick={addLifePolicy}
                className="flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors py-2"
              >
                <Plus className="w-4 h-4" />
                Add Policy
              </button>
            </div>
          )}

          {activeTab === 'disability' && (
            <div className="space-y-4">
              {disabilityPolicies.map(policy => (
                <div key={policy.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <button 
                    onClick={() => toggleDisabilityPolicy(policy.id)}
                    className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] hover:bg-slate-100 transition-colors text-left"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                      <span className="font-semibold text-slate-900 text-sm">{policy.provider || 'New Policy'}</span>
                      {!policy.open && policy.monthlyBenefit && (
                        <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
                          ${policy.monthlyBenefit} / mo
                        </span>
                      )}
                    </div>
                    {policy.open ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>
                  {policy.open && (
                    <div className="p-4 sm:p-5 bg-white border-t border-slate-100 space-y-5">
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Provider</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Guardian" 
                          value={policy.provider}
                          onChange={(e) => updateDisabilityPolicy(policy.id, 'provider', e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Monthly Benefit</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="text-slate-400 font-medium">$</span>
                          </div>
                          <input 
                            type="text" 
                            placeholder="0" 
                            value={policy.monthlyBenefit}
                            onChange={(e) => updateDisabilityPolicy(policy.id, 'monthlyBenefit', formatCurrency(e.target.value))}
                            className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Age Limit</label>
                        <input 
                          type="text" 
                          placeholder="0" 
                          value={policy.ageLimit}
                          onChange={(e) => updateDisabilityPolicy(policy.id, 'ageLimit', e.target.value.replace(/[^\d]/g, ''))}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Wait Period</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 90" 
                          value={policy.waitPeriod}
                          onChange={(e) => updateDisabilityPolicy(policy.id, 'waitPeriod', e.target.value.replace(/[^\d]/g, ''))}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                        />
                      </div>
                      
                      <div className="flex items-center justify-between pt-2">
                        <div>
                          <label className="block text-sm font-medium text-slate-700">Work Policy</label>
                          <p className="text-sm text-slate-500">Is this a policy offered through work?</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-sm font-semibold ${policy.workPolicy ? 'text-[#376FE6]' : 'text-slate-500'}`}>
                            {policy.workPolicy ? 'Yes' : 'No'}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateDisabilityPolicy(policy.id, 'workPolicy', !policy.workPolicy)}
                            className={`w-12 h-6 rounded-full p-1 transition-colors ${policy.workPolicy ? 'bg-[#376FE6]' : 'bg-slate-300'}`}
                          >
                            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${policy.workPolicy ? 'translate-x-6' : 'translate-x-0'}`} />
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 pt-5 border-t border-slate-100 flex justify-start">
                        <button 
                          onClick={() => removeDisabilityPolicy(policy.id)}
                          className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove Policy
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <button 
                onClick={addDisabilityPolicy}
                className="flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors py-2"
              >
                <Plus className="w-4 h-4" />
                Add Policy
              </button>
            </div>
          )}

          {activeTab === 'liability' && (
            <div className="space-y-4">
              {liabilityPolicies.map(policy => (
                <div key={policy.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <button 
                    onClick={() => toggleLiabilityPolicy(policy.id)}
                    className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] hover:bg-slate-100 transition-colors text-left"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                      <span className="font-semibold text-slate-900 text-sm">{policy.type || 'New Policy'}</span>
                      {!policy.open && (policy.owner || policy.coverage) && (
                        <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
                          {policy.owner} {policy.owner && policy.coverage && '·'} {policy.coverage && `$${policy.coverage}`}
                        </span>
                      )}
                    </div>
                    {policy.open ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>
                  {policy.open && (
                    <div className="p-4 sm:p-5 bg-white border-t border-slate-100 space-y-5">
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Type</label>
                        <div className="relative">
                          <select 
                            value={policy.type}
                            onChange={(e) => updateLiabilityPolicy(policy.id, 'type', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${policy.type ? 'text-slate-900' : 'text-slate-400'}`}
                          >
                            <option value="" disabled hidden>Select an option</option>
                            <option value="Personal">Personal</option>
                            <option value="Occurrence">Occurrence</option>
                            <option value="Other">Other</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Owner</label>
                        <div className="relative">
                          <select 
                            value={policy.owner}
                            onChange={(e) => updateLiabilityPolicy(policy.id, 'owner', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${policy.owner ? 'text-slate-900' : 'text-slate-400'}`}
                          >
                            <option value="" disabled hidden>Select an option</option>
                            <option value="Household">Household</option>
                            <option value="Sarah Silva">Sarah Silva</option>
                            <option value="David Silva">David Silva</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Provider</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Travelers" 
                          value={policy.provider}
                          onChange={(e) => updateLiabilityPolicy(policy.id, 'provider', e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Coverage</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="text-slate-400 font-medium">$</span>
                          </div>
                          <input 
                            type="text" 
                            placeholder="0" 
                            value={policy.coverage}
                            onChange={(e) => updateLiabilityPolicy(policy.id, 'coverage', formatCurrency(e.target.value))}
                            className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                          />
                        </div>
                      </div>

                      <div className="mt-5 pt-5 border-t border-slate-100 flex justify-start">
                        <button 
                          onClick={() => removeLiabilityPolicy(policy.id)}
                          className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove Policy
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <button 
                onClick={addLiabilityPolicy}
                className="flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors py-2"
              >
                <Plus className="w-4 h-4" />
                Add Policy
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
