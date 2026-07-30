import React, { useState } from 'react';
import { Header } from './components/Header';
import { BeforeYouStart } from './components/BeforeYouStart';
import { PersonalInformation } from './components/PersonalInformation';
import { Income } from './components/Income';
import { Expenses } from './components/Expenses';
import { BalanceSheetAssets } from './components/BalanceSheetAssets';
import { BalanceSheetLiabilities } from './components/BalanceSheetLiabilities';
import { ContingencyPlanning } from './components/ContingencyPlanning';
import { DocumentChecklist } from './components/DocumentChecklist';
import { OnboardingComplete } from './components/OnboardingComplete';

export default function App() {
  const [step, setStep] = useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] font-sans overflow-y-auto">
      <Header step={step} onStepClick={setStep} />
      {step === 0 && <BeforeYouStart onNext={() => setStep(1)} />}
      {step === 1 && <PersonalInformation onNext={() => setStep(2)} onBack={() => setStep(0)} />}
      {step === 2 && <Income onNext={() => setStep(3)} onBack={() => setStep(1)} />}
      {step === 3 && <Expenses onNext={() => setStep(4)} onBack={() => setStep(2)} />}
      {step === 4 && <BalanceSheetAssets onNext={() => setStep(5)} onBack={() => setStep(3)} />}
      {step === 5 && <BalanceSheetLiabilities onNext={() => setStep(6)} onBack={() => setStep(4)} />}
      {step === 6 && <ContingencyPlanning onNext={() => setStep(7)} onBack={() => setStep(5)} />}
      {step === 7 && <DocumentChecklist onNext={() => setStep(8)} onBack={() => setStep(6)} />}
      {step === 8 && <OnboardingComplete />}
    </div>
  );
}
