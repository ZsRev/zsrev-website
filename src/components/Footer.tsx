import { useState } from 'react';
import { ShieldCheck, ArrowUpRight, FileText, Mail, Phone } from 'lucide-react';
import { PrivacyModal } from './PrivacyModal';

interface FooterProps {
  onNavigateServices: () => void;
  onNavigateCybersecurity: () => void;
  onNavigateContact: () => void;
  onNavigateHome?: () => void;
}

const WHATSAPP_URL = 'https://wa.me/923064330657?text=Hi%20ZSREV%2C%20I%20have%20a%20question%20about%20prior%20authorizations%20and%20EMR%20workflows.';

export function Footer({
  onNavigateServices,
  onNavigateCybersecurity,
  onNavigateContact,
  onNavigateHome,
}: FooterProps) {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <>
      <footer className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#070A0E]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand & CTA */}
            <div className="md:col-span-5 space-y-4">
              <a
                href="/"
                onClick={goHome}
                className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E] text-white dark:bg-[#39FF14] dark:text-[#070A0E]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span>ZSREV</span>
              </a>
              <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Prior authorization services, EMR workflow optimization, and revenue-cycle diagnostics for independent practices and healthcare vendors.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0F766E] dark:border-[#39FF14]/30 dark:bg-[#39FF14]/10 dark:text-[#39FF14]">
                <span>Operations only · Zero PHI collected</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Tools &amp; Calculators
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                  <li><a href="/#free-tools" onClick={goHome} className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">Free Practice Calculators</a></li>
                  <li><a href="/cost-benchmark" className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">Cost Benchmarking</a></li>
                  <li><a href="/denial-check" className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">Denial Rate Impact</a></li>
                  <li><a href="/npi-lookup" className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">NPI Registry Lookup</a></li>
                  <li><a href="/timely-filing" className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">Timely Filing Calculator</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Company
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                  <li><a href="/" onClick={goHome} className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">Home</a></li>
                  <li><a href="/services" onClick={(e) => { e.preventDefault(); onNavigateServices(); }} className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">Services</a></li>
                  <li><a href="/contact" onClick={(e) => { e.preventDefault(); onNavigateContact(); }} className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">Contact</a></li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setIsPrivacyOpen(true)}
                      className="text-left hover:text-[#0F766E] dark:hover:text-[#39FF14]"
                    >
                      Privacy &amp; Data
                    </button>
                  </li>
                  <li>
                    <a
                      href="/cybersecurity-resources"
                      onClick={(e) => { e.preventDefault(); onNavigateHome ? onNavigateHome() : onNavigateCybersecurity(); }}
                      className="inline-flex items-center gap-1 hover:text-[#0F766E] dark:hover:text-[#39FF14]"
                    >
                      <span>Cybersecurity (CISA)</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Connect
                </h3>
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href="https://linkedin.com/in/zahidshahh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A66C2] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#004182]"
                  >
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#128C7E]"
                  >
                    <span>WhatsApp 24/7</span>
                  </a>
                  <a
                    href="mailto:hello@zsrev.com"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} ZSREV. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button type="button" onClick={() => setIsPrivacyOpen(true)} className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">
                Privacy &amp; BAA Policy
              </button>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-white/20">·</span>
              <a href="/services" onClick={(e) => { e.preventDefault(); onNavigateServices(); }} className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">
                Staffing &amp; PA Services
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-white/20">·</span>
              <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigateContact(); }} className="hover:text-[#0F766E] dark:hover:text-[#39FF14]">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>

      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </>
  );
}
