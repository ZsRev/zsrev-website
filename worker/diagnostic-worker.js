const RCM_RISK_ALERT_TEXT =
  'Your denial discovery lag is a critical revenue risk. Industry benchmarks show practices with this profile lose a significant percentage of collectible revenue annually. Prioritizing automated denial management or an RCM audit is highly recommended.';

const VENDORS = [
  { name: 'Cerbo', profile: 'Lightweight relationship-first EHR for independent primary care and lean clinics.' },
  { name: 'athenahealth', profile: 'Cloud EHR + integrated RCM and denial management for growing practices.' },
  { name: 'AdvancedMD', profile: 'Practice management and RCM with strong denial analytics.' },
  { name: 'Waystar', profile: 'Enterprise RCM and denial prevention platform.' },
  { name: 'Veradigm RCS', profile: 'Revenue cycle services for small and mid-size practices.' },
];

const CORS = {
  'Access-Control-Allow-Origin': 'https://www.zsrev.com',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json',
};

function validateAnswers(a) {
  if (!a || typeof a !== 'object') return null;
  if (!['billing', 'clinical', 'other'].includes(a.strugglePath)) return null;
  return a;
}

function isHighDenial(a) {
  return (
    a.strugglePath === 'billing' &&
    (['6%–10%', '10%–15%', 'Over 15%', 'Not sure'].includes(a.currentDenialRate) ||
      ['45–60 days', '60+ days'].includes(a.arDays) ||
      a.clearinghouseRework === 'Daily manual rework')
  );
}

function buildReport(answers) {
  const high = isHighDenial(answers);
  const path = answers.strugglePath;

  const byPath = {
    billing: {
      category: high ? 'Integrated RCM' : 'Workflow Layer on Top of Existing EMR',
      rationale: 'Based on your billing and denial profile, tightening the revenue cycle is the highest-leverage first step.',
      risks: [
        { title: 'Delayed Denial Visibility', mechanism: 'Denial lag -> Revenue leakage', detail: 'Denials surface late, reducing appeal windows and collectible revenue.' },
        { title: 'Manual Rework Overhead', mechanism: 'Clearinghouse rework -> Staff hours lost', detail: 'Daily manual rework consumes admin time that could go to patient-facing work.' },
      ],
      impactRange: '$28,000 – $55,000/yr & 300+ clinician hours',
      impactDisclaimer: 'Based on industry averages, practices your size lose approximately $28,000 – $55,000 annually due to delayed denial discovery. This is a conservative estimate, not a guarantee.',
      vendors: high
        ? [{ name: 'Veradigm RCS', oneLineReason: 'RCM services that address elevated denial exposure.' }, { name: 'AdvancedMD', oneLineReason: 'Denial analytics suited to high-rework billing teams.' }, { name: 'Waystar', oneLineReason: 'Denial prevention at scale.' }]
        : [{ name: 'Cerbo', oneLineReason: 'Lightweight fit for independent primary care.' }, { name: 'athenahealth', oneLineReason: 'Integrated RCM without heavy ops overhead.' }],
    },
    clinical: {
      category: 'AI Scribe',
      rationale: 'Your clinical/admin profile points to documentation and prior-auth drag as the main bottleneck.',
      risks: [
        { title: 'After-Hours Charting Burden', mechanism: 'Documentation load -> Clinician burnout', detail: 'Excess charting time reduces capacity and increases admin fatigue.' },
        { title: 'Prior Auth Turnaround Drag', mechanism: 'Manual PA checks -> Delayed care', detail: 'Manual payer portal checks slow scheduling and referral throughput.' },
      ],
      impactRange: '$22,000 – $48,000/yr & 250+ clinician hours',
      impactDisclaimer: 'Based on industry averages, practices your size lose approximately $22,000 – $48,000 annually due to documentation and prior-auth drag. This is a conservative estimate, not a guarantee.',
      vendors: [{ name: 'athenahealth', oneLineReason: 'Integrated clinical + RCM workflows.' }, { name: 'AdvancedMD', oneLineReason: 'Documentation and workflow automation for lean teams.' }],
    },
    other: {
      category: 'Workflow Layer on Top of Existing EMR',
      rationale: 'Your friction is cross-system workflow rather than the EMR itself.',
      risks: [
        { title: 'Cross-System Handoff Gaps', mechanism: 'Fragmented tools -> Lost context', detail: 'Data moving between systems creates rework and dropped handoffs.' },
        { title: 'Admin Overhead Growth', mechanism: 'Manual coordination -> Rising cost', detail: 'Weekly admin overhead grows with each added tool.' },
      ],
      impactRange: '$18,000 – $40,000/yr & 200+ staff hours',
      impactDisclaimer: 'Based on industry averages, practices your size lose approximately $18,000 – $40,000 annually due to cross-system workflow friction. This is a conservative estimate, not a guarantee.',
      vendors: [{ name: 'Cerbo', oneLineReason: 'Lean clinic workflow fit.' }, { name: 'athenahealth', oneLineReason: 'Consolidates clinical and billing workflows.' }],
    },
  };

  const cfg = byPath[path] || byPath.other;
  return {
    executiveSummary: `Practice profile indicates ${path} workflow friction. ${high ? 'Elevated denial exposure detected; prioritize RCM review.' : 'No elevated denial exposure detected.'}`,
    rcmRiskAlert: high ? RCM_RISK_ALERT_TEXT : '',
    topRisks: cfg.risks,
    impactRange: cfg.impactRange,
    impactDisclaimer: cfg.impactDisclaimer,
    recommendedCategory: cfg.category,
    categoryRationale: cfg.rationale,
    vendorMatches: cfg.vendors,
    generatedAt: new Date().toISOString(),
  };
}

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: CORS });
    }
    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON body.' }), { status: 400, headers: CORS });
    }
    const answers = validateAnswers(body?.answers);
    if (!answers) {
      return new Response(
        JSON.stringify({ error: 'Please complete all diagnostic checkpoints using the provided options.' }),
        { status: 400, headers: CORS }
      );
    }
    const report = buildReport(answers);
    return new Response(JSON.stringify(report), { status: 200, headers: CORS });
  },
};