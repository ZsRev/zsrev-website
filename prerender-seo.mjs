import fs from 'fs';
import path from 'path';

const DIST = path.resolve('dist');
const ORIGIN = 'https://www.zsrev.com';
const base = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const routes = [
  { path: '/', title: 'ZSRev | EMR Consulting & RCM Denial Management', description: 'Vendor-neutral EMR & RCM consulting for independent practices. Quantify revenue leaks in 2 minutes—zero PHI.' },
  { path: '/free-tools', title: 'Free RCM Denial & AI Scribe Calculators | ZSRev', description: 'Free RCM denial management & AI scribe ROI tools for independent medical practices. Estimate lost revenue & EMR consulting savings—zero PHI.' },
  { path: '/benchmark', title: 'Cost Benchmarking & CPT Reimbursement Calculator | ZSRev', description: 'Compare CPT code reimbursement across Medicare, commercial PPO, and Medicaid fee schedules. Free interactive cost benchmarking tool for medical practices.' },
  { path: '/denial-check', title: 'Denial Reason Quick-Check | ZSRev', description: 'Check 2026 clearinghouse benchmark denial rates and remediation guidance by payer type and denial reason.' },
  { path: '/npi-lookup', title: 'NPI Registry & Taxonomy Lookup | ZSRev', description: 'Query the public CMS NPPES NPI Registry to verify provider names, taxonomy codes, and billing addresses.' },
  { path: '/payer-directory', title: 'Payer Portal & EDI Directory | ZSRev', description: 'Search Availity, Optum, Medicare MACs, and commercial payer portals alongside ERA/EFT Payer IDs.' },
  { path: '/credentialing-checklist', title: 'Credentialing & CAQH Readiness Checklist | ZSRev', description: 'Interactive readiness checklist for state license expiration, DEA renewal, malpractice COI, and CAQH ProView attestation.' },
  { path: '/modifier-guide', title: 'CPT / ICD-10 Modifier & Bundling Guide | ZSRev', description: 'Quick-reference guide for Modifiers 25, 59, XE, XP, XS, and XU to prevent NCCI bundling claim rejections.' },
  { path: '/timely-filing', title: 'Timely Filing Limit Calculator | ZSRev', description: 'Calculate exact initial submission and appeal deadlines for Medicare, Medicaid, and Commercial claims by Date of Service.' },
  { path: '/services', title: 'EMR Consulting, Workflow & RCM Services | ZSRev', description: 'Independent workflow optimization, RCM denial consulting, and vendor-neutral EHR selection services for medical practices.' },
  { path: '/about', title: 'About ZSRev | EMR & RCM Consulting', description: 'ZSRev EMR & RCM consulting for independent medical practices before signing an EHR contract.' },
  { path: '/cybersecurity-resources', title: 'Free Cybersecurity & Ransomware Resources (CISA) | ZSRev', description: 'Official StopRansomware.gov, CISA, and HHS cybersecurity toolkits and checklists for independent medical practices.' },
  { path: '/diagnostic', title: 'Free Dynamic EMR & RCM Diagnostic | ZSRev', description: '100% free branching EMR consulting and RCM denial management diagnostic for independent medical practices. No credit card and zero PHI.' },
  { path: '/report', title: 'Private Practice Diagnostic Report | ZSRev', description: 'Private operational diagnostic report generated for your practice workflow. Not indexed by search engines.', noIndex: true },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function bake(route) {
  const canonical = ORIGIN + route.path;
  const ogImage = ORIGIN + '/og-image.jpg';
  let html = base;

  html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title>${esc(route.title)}</title>`);
  html = html.replace(/<meta[^>]*name="description"[^>]*>/i, `<meta name="description" content="${esc(route.description)}" />`);
  html = html.replace(/<meta[^>]*name="robots"[^>]*>/i, `<meta name="robots" content="${route.noIndex ? 'noindex' : 'index, follow'}" />`);

  if (route.noIndex) {
    html = html.replace(/<link[^>]*rel="canonical"[^>]*>/i, '');
  } else {
    html = html.replace(/<link[^>]*rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`);
    if (!/<link[^>]*rel="canonical"/i.test(html)) {
      html = html.replace('</head>', `<link rel="canonical" href="${canonical}" />\n</head>`);
    }
  }

  html = html.replace(/<meta[^>]*property="og:title"[^>]*>/i, `<meta property="og:title" content="${esc(route.title)}" />`);
  html = html.replace(/<meta[^>]*property="og:description"[^>]*>/i, `<meta property="og:description" content="${esc(route.description)}" />`);
  html = html.replace(/<meta[^>]*property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}" />`);
  html = html.replace(/<meta[^>]*name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${esc(route.title)}" />`);
  html = html.replace(/<meta[^>]*name="twitter:description"[^>]*>/i, `<meta name="twitter:description" content="${esc(route.description)}" />`);

  if (!route.noIndex) {
    const ld = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'ZSRev', url: ORIGIN, applicationCategory: 'BusinessApplication', operatingSystem: 'All', description: route.description };
    html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
  }
  return html;
}

let count = 0;
for (const r of routes) {
  const outDir = r.path === '/' ? DIST : path.join(DIST, r.path.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), bake(r), 'utf8');
  count++;
}
console.log(`Prerendered ${count} routes.`);