import { useState } from 'react';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

interface FreePAIntakeFormProps {
  onBack: () => void;
}

const WHATSAPP_URL = 'https://wa.me/923064330657?text=Hi%20ZSREV%2C%20I%20would%20like%20to%20claim%20my%203%20free%20prior%20authorizations.';

export function FreePAIntakeForm({ onBack }: FreePAIntakeFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    practiceName: '',
    contactName: '',
    email: '',
    phone: '',
    npi: '',
    payer: '',
    cptCode: '',
    ehrSystem: '',
    notes: '',
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void trackEvent('free_pa_intake_submit', {
      practiceName: form.practiceName,
      payer: form.payer,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-slate-900 dark:text-[#F1F5F9] sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#0B1017]">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#0F766E] dark:text-[#39FF14]" />
          <h1 className="mt-4 font-display text-2xl font-extrabold">Request Received — 3 Free PA Authorizations</h1>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            Our team will reach out within 24 hours to confirm your BAA and begin processing your first three prior authorizations.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white"
            >
              Fast-track via WhatsApp
            </a>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold dark:border-white/15"
            >
              Back to Home
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 text-slate-900 dark:text-[#F1F5F9] sm:px-6 sm:py-14">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline dark:text-[#39FF14]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </button>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1017] sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/20 bg-teal-50 px-3 py-1 text-xs font-bold text-[#0F766E] dark:border-[#39FF14]/30 dark:bg-[#39FF14]/10 dark:text-[#39FF14]">
          <ShieldCheck className="h-3.5 w-3.5" /> Zero PHI · Handled Under Signed BAA
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
          Claim Your First 3 Free Prior Authorizations
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Submit basic operational details below. Do not include patient PHI — we will send a secure BAA and intake link first.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Practice / Organization Name *</label>
            <input
              required
              value={form.practiceName}
              onChange={(e) => handleChange('practiceName', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
              placeholder="e.g. Sunrise Family Medicine"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Your Name *</label>
            <input
              required
              value={form.contactName}
              onChange={(e) => handleChange('contactName', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
              placeholder="Practice Manager / Provider"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Work Email *</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
              placeholder="you@practice.com"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Phone / WhatsApp</label>
            <input
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Provider / Group NPI</label>
            <input
              value={form.npi}
              onChange={(e) => handleChange('npi', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
              placeholder="10-digit NPI (optional)"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">EHR / PM System</label>
            <input
              value={form.ehrSystem}
              onChange={(e) => handleChange('ehrSystem', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
              placeholder="e.g. Epic, Athena, eClinicalWorks"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Payer(s) for PA</label>
            <input
              value={form.payer}
              onChange={(e) => handleChange('payer', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
              placeholder="e.g. BCBS, UHC, Aetna, Medicare Advantage"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">CPT / Service Type</label>
            <input
              value={form.cptCode}
              onChange={(e) => handleChange('cptCode', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
              placeholder="e.g. MRI lumbar spine / 72148"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Operational Notes (No PHI)</label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
              placeholder="Current backlog size, portal delays, or preferred contact time."
            />
          </div>
          <div className="sm:col-span-2 mt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-bold text-white hover:bg-[#0D5F59] dark:bg-[#39FF14] dark:text-[#070A0E]"
            >
              Submit 3-Free-PA Request
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 dark:border-white/15 dark:text-slate-200"
            >
              Or Send via WhatsApp
            </a>
          </div>
        </form>
      </div>
    </main>
  );
}
