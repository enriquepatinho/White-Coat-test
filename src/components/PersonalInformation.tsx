import React, { useState } from 'react';
import { User, Users, MapPin, Mail, Phone, Cake, ChevronDown, ChevronUp, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

export function PersonalInformation({ onNext, onBack }: { onNext: () => void, onBack: () => void }) {
  const [children, setChildren] = useState([{ id: 1, open: true }]);

  const addChild = () => {
    setChildren([...children.map(c => ({ ...c, open: false })), { id: children.length + 1, open: true }]);
  };

  const toggleChild = (id: number) => {
    setChildren(children.map(c => c.id === id ? { ...c, open: !c.open } : { ...c, open: false }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let numericValue = e.target.value.replace(/\D/g, '');
    if (numericValue.length > 10) numericValue = numericValue.slice(0, 10);
    
    let formatted = numericValue;
    if (numericValue.length > 3 && numericValue.length <= 6) {
      formatted = `${numericValue.slice(0, 3)}-${numericValue.slice(3)}`;
    } else if (numericValue.length > 6) {
      formatted = `${numericValue.slice(0, 3)}-${numericValue.slice(3, 6)}-${numericValue.slice(6)}`;
    }
    
    e.target.value = formatted;
  };

  return (
    <div className="flex-1 flex flex-col items-center py-10 px-4 sm:px-6 pb-32">
      {/* Icon */}
      <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4 text-[#376FE6]">
        <User className="w-6 h-6" strokeWidth={1.5} />
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-slate-900 mb-10">
        STEP 1: Personal Information
      </h1>

      <div className="w-full max-w-[800px] space-y-6">
        {/* Client 1 */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#376FE6]">
              <User className="w-5 h-5" strokeWidth={2} />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Client 1</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">First Name <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Type here" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Last Name <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Type here" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Email Address <span className="text-red-500">*</span></label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input type="email" placeholder="e.g. name@email.com" className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Phone Number <span className="text-red-500">*</span></label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-slate-400" />
                </div>
                <input type="tel" placeholder="e.g 555-234-5678" onChange={handlePhoneChange} className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Date of Birth <span className="text-red-500">*</span></label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Cake className="h-5 w-5 text-slate-400" />
                </div>
                <input type="date" className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all text-slate-900 bg-white" />
              </div>
            </div>
          </div>
        </section>

        {/* Client 2 */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#376FE6]">
              <Users className="w-5 h-5" strokeWidth={2} />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Client 2</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">First Name <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Type here" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Last Name <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Type here" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Email Address <span className="text-red-500">*</span></label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input type="email" placeholder="e.g. name@email.com" className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Phone Number <span className="text-red-500">*</span></label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-slate-400" />
                </div>
                <input type="tel" placeholder="e.g 555-234-5678" onChange={handlePhoneChange} className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">Date of Birth <span className="text-red-500">*</span></label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Cake className="h-5 w-5 text-slate-400" />
                </div>
                <input type="date" className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all text-slate-900 bg-white" />
              </div>
            </div>
          </div>
        </section>

        {/* Children */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#376FE6]">
              <Users className="w-5 h-5" strokeWidth={2} />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Children</h2>
          </div>

          <div className="space-y-4">
            {children.map((child, index) => (
              <div key={child.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                <button 
                  onClick={() => toggleChild(child.id)}
                  className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] hover:bg-slate-100 transition-colors"
                >
                  <span className="font-semibold text-slate-900 text-sm">Child {index + 1}</span>
                  {child.open ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>
                {child.open && (
                  <div className="p-4 sm:p-5 bg-white border-t border-slate-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">First Name <span className="text-red-500">*</span></label>
                        <input type="text" placeholder="Type here" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Last Name <span className="text-red-500">*</span></label>
                        <input type="text" placeholder="Type here" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
                      </div>
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700">Date of Birth</label>
                        <input type="date" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <button 
              onClick={addChild}
              className="flex items-center gap-2 text-sm font-semibold text-[#376FE6] hover:text-[#2d5abd] transition-colors py-2"
            >
              <Plus className="w-4 h-4" />
              Add Children
            </button>
          </div>
        </section>

        {/* Address */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#376FE6]">
              <MapPin className="w-5 h-5" strokeWidth={2} />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Address</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-1.5 md:col-span-3">
              <label className="block text-sm font-medium text-slate-700">Street Address <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Type here" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
            </div>
            <div className="space-y-1.5 md:col-span-1">
              <label className="block text-sm font-medium text-slate-700">City <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Type here" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
            </div>
            <div className="space-y-1.5 md:col-span-1">
              <label className="block text-sm font-medium text-slate-700">State <span className="text-red-500">*</span></label>
              <div className="relative">
                <select defaultValue="" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all bg-white appearance-none text-slate-900">
                  <option value="" disabled hidden>Select state</option>
                  <option value="TX">TX</option>
                  <option value="CA">CA</option>
                  <option value="NY">NY</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </div>
              </div>
            </div>
            <div className="space-y-1.5 md:col-span-1">
              <label className="block text-sm font-medium text-slate-700">Zip Code <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Type here" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#376FE6] focus:ring-1 focus:ring-[#376FE6] outline-none transition-all placeholder:text-slate-400 text-slate-900 bg-white" />
            </div>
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
