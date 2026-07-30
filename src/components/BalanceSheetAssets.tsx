import React, { useState } from 'react';
import { Scale, ChevronDown, ChevronUp, Plus, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';

interface Asset {
  id: number;
  open: boolean;
  type: string;
  description: string;
  owner: string;
  beneficiary?: string;
  value: string;
}

export function BalanceSheetAssets({ onNext, onBack }: { onNext: () => void, onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'cash' | 'capital' | 'investment' | 'allocated'>('cash');
  
  const [cashAssets, setCashAssets] = useState<Asset[]>([
    { id: 1, open: false, type: 'Checking Account', description: 'Banking account', owner: 'David Silva', value: '25,000' },
    { id: 2, open: true, type: 'Savings Account', description: 'Emergency savings', owner: 'David Silva', value: '15,000' }
  ]);
  const [capitalAssets, setCapitalAssets] = useState<Asset[]>([]);
  const [investmentAssets, setInvestmentAssets] = useState<Asset[]>([
    { id: 3, open: true, type: '401(k)', description: 'Employer 401(k)', owner: 'David Silva', value: '185,000' }
  ]);
  const [allocatedAssets, setAllocatedAssets] = useState<Asset[]>([
    { id: 4, open: true, type: '529', description: 'College savings for Emma', owner: 'David Silva', beneficiary: 'Emma Silva', value: '145,000' }
  ]);

  const currentAssets = 
    activeTab === 'cash' ? cashAssets : 
    activeTab === 'capital' ? capitalAssets : 
    activeTab === 'investment' ? investmentAssets : 
    allocatedAssets;

  const setCurrentAssets = 
    activeTab === 'cash' ? setCashAssets : 
    activeTab === 'capital' ? setCapitalAssets : 
    activeTab === 'investment' ? setInvestmentAssets : 
    setAllocatedAssets;

  const addAsset = () => {
    const nextId = Date.now();
    setCurrentAssets([...currentAssets.map(a => ({ ...a, open: false })), { id: nextId, open: true, type: '', description: '', owner: '', beneficiary: '', value: '' }]);
  };

  const toggleAsset = (id: number) => {
    setCurrentAssets(currentAssets.map(a => a.id === id ? { ...a, open: !a.open } : { ...a, open: false }));
  };

  const removeAsset = (id: number) => {
    setCurrentAssets(currentAssets.filter(a => a.id !== id));
  };

  const updateAsset = (id: number, field: keyof Asset, value: string) => {
    setCurrentAssets(currentAssets.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const handleValueChange = (id: number, value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');
    const formatted = numericValue ? new Intl.NumberFormat('en-US').format(parseInt(numericValue, 10)) : '';
    updateAsset(id, 'value', formatted);
  };

  const getSubtitle = (asset: Asset) => {
    const parts = [];
    if (asset.owner) parts.push(asset.owner);
    if (asset.value) parts.push(`$${asset.value}`);
    return parts.join(' · ');
  };

  const getTitle = (asset: Asset) => {
    const parts = [];
    if (asset.type) parts.push(asset.type);
    if (asset.description) parts.push(asset.description);
    return parts.join(' - ') || 'New Asset';
  };

  const handleContinue = () => {
    if (activeTab === 'cash') setActiveTab('capital');
    else if (activeTab === 'capital') setActiveTab('investment');
    else if (activeTab === 'investment') setActiveTab('allocated');
    else onNext();
  };

  const handleBack = () => {
    if (activeTab === 'allocated') setActiveTab('investment');
    else if (activeTab === 'investment') setActiveTab('capital');
    else if (activeTab === 'capital') setActiveTab('cash');
    else onBack();
  };

  const tabs = [
    { id: 'cash', label: 'Cash' },
    { id: 'capital', label: 'Capital' },
    { id: 'investment', label: 'Investment' },
    { id: 'allocated', label: 'Allocated Funds' }
  ];

  const getTypeOptions = () => {
    switch (activeTab) {
      case 'cash': return ['Checking Account', 'Savings Account', 'CD', 'Money Market', 'Other'];
      case 'capital': return ['Primary Residence', 'Secondary Residence', 'Vehicle', 'Other'];
      case 'investment': return ['401(k)', 'IRA', 'Roth IRA', 'Brokerage', 'Other'];
      case 'allocated': return ['529', 'UTMA', 'Trust', 'Other'];
      default: return [];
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
        Balance Sheet - Assets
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
          
          {currentAssets.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <p className="text-slate-500 text-sm mb-4">No {activeTab} assets added yet.</p>
              <button 
                onClick={addAsset}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Asset
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {currentAssets.map((asset, index) => (
                <div key={asset.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <button 
                    onClick={() => toggleAsset(asset.id)}
                    className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] hover:bg-slate-100 transition-colors text-left"
                  >
                    <div>
                      <span className="font-semibold text-slate-900 text-sm block">{getTitle(asset)}</span>
                      {!asset.open && getSubtitle(asset) && (
                        <span className="text-xs font-semibold text-slate-500 mt-1 block">{getSubtitle(asset)}</span>
                      )}
                    </div>
                    {asset.open ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>
                  {asset.open && (
                    <div className="p-4 sm:p-5 bg-white border-t border-slate-100 space-y-5">
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Asset Type</label>
                        <div className="relative">
                          <select 
                            value={asset.type}
                            onChange={(e) => updateAsset(asset.id, 'type', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${asset.type ? 'text-slate-900' : 'text-slate-400'}`}
                          >
                            <option value="" disabled hidden>Select one option</option>
                            {getTypeOptions().map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Description</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Emergency savings" 
                          value={asset.description}
                          onChange={(e) => updateAsset(asset.id, 'description', e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Owner</label>
                        <div className="relative">
                          <select 
                            value={asset.owner}
                            onChange={(e) => updateAsset(asset.id, 'owner', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${asset.owner ? 'text-slate-900' : 'text-slate-400'}`}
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

                      {activeTab === 'allocated' && (
                        <div className="space-y-1.5">
                          <label className="block text-sm font-medium text-slate-700">Beneficiary</label>
                          <div className="relative">
                            <select 
                              value={asset.beneficiary || ''}
                              onChange={(e) => updateAsset(asset.id, 'beneficiary', e.target.value)}
                              className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none ${asset.beneficiary ? 'text-slate-900' : 'text-slate-400'}`}
                            >
                              <option value="" disabled hidden>Select one option</option>
                              <option value="Emma Silva">Emma Silva</option>
                              <option value="Child 1">Child 1</option>
                              <option value="Child 2">Child 2</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                              <ChevronDown className="h-4 w-4 text-slate-400" />
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Value</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="text-slate-400 font-medium">$</span>
                          </div>
                          <input 
                            type="text" 
                            placeholder="0" 
                            value={asset.value}
                            onChange={(e) => handleValueChange(asset.id, e.target.value)}
                            className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" 
                          />
                        </div>
                      </div>

                      <div className="mt-5 pt-5 border-t border-slate-100 flex justify-start">
                        <button 
                          onClick={() => removeAsset(asset.id)}
                          className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove Asset
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <button 
                onClick={addAsset}
                className="flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors py-2"
              >
                <Plus className="w-4 h-4" />
                Add Asset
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
