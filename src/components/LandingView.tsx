import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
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
  const handleClaimPA = onStartPAIntake ?? onStartDiagnostic;

  return (
    <main className="flex-1 bg-slate-50 text-slate-900 dark:bg-[#070A0E] dark:text-[#F1F5F9]">
      {/* HERO + RIGHT-SIDE PREMIUM CALCULATOR SPLIT */}
      <section className="relative overflow-hidden mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16">
        <div className="relative max-w-3xl">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center rounded-md border border-teal-700/20 bg-teal-50 px-2.5 py-1 text-xs font-bold text-[#0F766E] dark:border-[#39FF14]/30 dark:bg-[#39FF14]/10 dark:text-[#39FF14]">
              ZSREV Resolution · 4.5 hrs/wk saved
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl leading-tight">
              Clear Your Prior Authorization Backlog in 24 Hours.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Manual re-keying delays schedules, staff capacity, and cashflow. Claim your first three authorizations or quantify your leakage with the live calculators.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleClaimPA}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0d655e] dark:bg-[#39FF14] dark:text-[#070A0E] dark:hover:bg-[#2ee010]"
              >
                <span>Claim Your Free Authorizations</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#free-tools"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
              >
                Explore Free Calculators
              </a>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 text-[#0F766E] dark:text-[#39FF14]" />
              <span>Zero PHI · Handled under signed BAA · No EMR migration required</span>
            </div>
          </div>        </div>
      </section>

      {/* FREE CALCULATORS (FULL WIDTH) */}
      <section id="free-tools" className="scroll-mt-24 border-t border-slate-200 bg-slate-50 py-12 dark:border-white/10 dark:bg-[#070A0E] sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FreeCalculators
              onStartDiagnostic={handleClaimPA}
              onNavigateBenchmark={onNavigateBenchmark}
              onNavigateDenialCheck={onNavigateDenialCheck}
              onNavigateNpiLookup={onNavigateNpiLookup}
              onNavigatePayerDirectory={onNavigatePayerDirectory}
              onNavigateCredentialingChecklist={onNavigateCredentialingChecklist}
              onNavigateModifierGuide={onNavigateModifierGuide}
              onNavigateTimelyFiling={onNavigateTimelyFiling}
            />
        </div>
      </section>

      {/* PAIN POINTS */}
      <PainPointsSections onStartDiagnostic={handleClaimPA} />

      {/* ABOUT SECTION (for /about tab) */}
      <section id="about" className="border-t border-slate-200 bg-white py-14 dark:border-white/10 dark:bg-[#0B1017] sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-10 dark:border-white/10 dark:bg-white/[0.03]">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#39FF14]">
              About ZSREV
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Built to give independent practices clarity before they sign another contract.
            </h2>
            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
              <p>
                The EMR and RCM world runs on misaligned incentives. Practices book demos that never happen. Vendors spend heavily on G2 and Capterra and still get appointments that produce zero results.
              </p>
              <p>
                ZSREV is HIPAA-certified, with experience on both the provider and vendor side — giving both a clear read on where things are actually leaking before another contract is signed.
              </p>
              <p>
                No PHI. No patient data. A few quick questions, a clear map of where to look next, and 24-hour prior authorization triage when you are ready to clear the backlog.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
