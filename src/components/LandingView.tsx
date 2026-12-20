import React from 'react';
import { PainPointsSections } from './PainPointsSections';
import { FreeCalculators } from './FreeCalculators';

interface LandingViewProps {
  onStartDiagnostic: () => void;
  onStartPAIntake?: () => void;
  onNavigateBenchmark?: () => void;
  onNavigateDenialCheck?: () => void;
  onNavigateNpiLookup?: () => void;
  onNavigatePayerDirectory?: () => void;
  onNavigateCredentialingChecklist?: () => void;
  onNavigateModifierGuide?: () => void;
  onNavigateTimelyFiling?: () => void;
}

export const LandingView = ({
  onStartDiagnostic,
  onStartPAIntake,
  onNavigateBenchmark,
  onNavigateDenialCheck,
  onNavigateNpiLookup,
  onNavigatePayerDirectory,
  onNavigateCredentialingChecklist,
  onNavigateModifierGuide,
  onNavigateTimelyFiling,
}: LandingViewProps) => {
  const handlePAClick = onStartPAIntake ?? onStartDiagnostic;

  return (
    <div className="w-full overflow-x-hidden bg-slate-50 text-slate-900 dark:bg-[#070A0E] dark:text-[#F1F5F9]">
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-md border border-teal-700/20 bg-teal-50 px-2.5 py-1 text-xs font-bold text-[#0F766E] dark:border-[#39FF14]/30 dark:bg-[#39FF14]/10 dark:text-[#39FF14]">
            ZSREV Resolution · 4.5 hrs/wk saved
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl leading-tight">
            Clear Your Prior Authorization Backlog in 24 Hours.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Manual re-keying delays schedules, staff capacity, and cashflow. Start with the free calculators below or claim your first three authorizations.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handlePAClick}
              className="inline-flex items-center justify-center rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0d655e] dark:bg-[#39FF14] dark:text-[#070A0E] dark:hover:bg-[#2ee010]"
            >
              Claim Your Free Authorizations
            </button>
            <a
              href="#free-tools"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            >
              Explore Free Calculators
            </a>
          </div>
        </div>
      </section>

      <div className="w-full overflow-x-hidden">
        <FreeCalculators
          onStartDiagnostic={handlePAClick}
          onNavigateBenchmark={onNavigateBenchmark}
          onNavigateDenialCheck={onNavigateDenialCheck}
          onNavigateNpiLookup={onNavigateNpiLookup}
          onNavigatePayerDirectory={onNavigatePayerDirectory}
          onNavigateCredentialingChecklist={onNavigateCredentialingChecklist}
          onNavigateModifierGuide={onNavigateModifierGuide}
          onNavigateTimelyFiling={onNavigateTimelyFiling}
        />
      </div>

      <div className="w-full overflow-x-hidden">
        <PainPointsSections onStartDiagnostic={handlePAClick} />
      </div>
    </div>
  );
};
