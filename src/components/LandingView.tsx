import React from 'react';
import { PainPointsSections } from './PainPointsSections';
import { FreeCalculators } from './FreeCalculators';

interface LandingViewProps {
  onStartDiagnostic: () => void;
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
  onNavigateBenchmark,
  onNavigateDenialCheck,
  onNavigateNpiLookup,
  onNavigatePayerDirectory,
  onNavigateCredentialingChecklist,
  onNavigateModifierGuide,
  onNavigateTimelyFiling,
}: LandingViewProps) => {
  return (
    <div className="landing-view-container">
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
        Clear Your Prior Authorization Backlog in 24 Hours.
      </h1>
      <p className="mt-4 text-lg">
        Manual re-keying delays schedules, staff capacity, and cashflow. Start with the free calculators below or claim your first three authorizations.
      </p>
      <div className="mt-6">
        <button onClick={onStartDiagnostic}>Claim Your Free Authorizations</button>
      </div>

      <section id="calculators" className="mt-12">
        <FreeCalculators
          onStartDiagnostic={onStartDiagnostic}
          onNavigateBenchmark={onNavigateBenchmark}
          onNavigateDenialCheck={onNavigateDenialCheck}
          onNavigateNpiLookup={onNavigateNpiLookup}
          onNavigatePayerDirectory={onNavigatePayerDirectory}
          onNavigateCredentialingChecklist={onNavigateCredentialingChecklist}
          onNavigateModifierGuide={onNavigateModifierGuide}
          onNavigateTimelyFiling={onNavigateTimelyFiling}
        />
      </section>

      <section id="audiences">
        <PainPointsSections />
      </section>
    </div>
  );
};
