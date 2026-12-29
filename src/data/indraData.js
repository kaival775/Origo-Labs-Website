export const CONTACT_EMAIL = 'origolabs-business@origolabs.in'

export const BRAND = {
  name: 'Indra Finance OS',
  org: 'Origo Labs',
  fullName: 'Indra Finance OS by Origo Labs',
  tag: 'v2.0.1-setu',
  repo: 'https://github.com/Artyfowl1710/indra_Origo-Labs',
  handbookUrl: 'https://Artyfowl1710.github.io/indra_Origo-Labs/',
  founder: {
    name: 'Mihir Khatri',
    role: 'Founder & CEO',
    location: 'Mumbai, India',
    email: CONTACT_EMAIL,
    linkedin: 'https://www.linkedin.com/in/mihir-khatri-bbb57a37a/',
    portfolio: 'https://artyfowl1710.github.io/',
    monogram: 'MK',
  },
  team: [
    {
      id: 'ID 01',
      name: 'Mihir Khatri',
      role: 'Founder & CEO',
      focus: 'Private AI engines, rule-based checks, and Indian finance automation.',
      location: 'INDIA',
      monogram: 'MK',
      email: 'mihir@origolabs.in',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mihir-khatri-bbb57a37a/' },
        { label: 'GitHub', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs' },
        { label: 'WEB', href: 'https://artyfowl1710.github.io/' },
        { label: 'MAIL', href: 'mailto:mihir@origolabs.in?subject=Indra%20Finance%20OS%20Inquiry' },
      ],
    },
    {
      id: 'ID 02',
      name: 'Kaivalya Sonawane',
      role: 'Co-Founder & CTO',
      focus: 'Private cloud setup, Tally & Zoho Books exports, and audit trails.',
      location: 'INDIA',
      monogram: 'KS',
      email: 'kaivalya@origolabs.in',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaivalya-sonawane/' },
        { label: 'GitHub', href: 'https://github.com/kaival775' },
        { label: 'ARCH', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs/blob/main/docs/ARCHITECTURE.md' },
        { label: 'MAIL', href: 'mailto:kaivalya@origolabs.in?subject=Indra%20Finance%20OS%20Architecture' },
      ],
    },
    {
      id: 'ID 03',
      name: 'Divya Pandey',
      role: 'Co-Founder & CFO',
      focus: 'Leads CA firm partnerships, pricing economics, and pilot operations.',
      location: 'INDIA',
      monogram: 'DP',
      email: 'divya@origolabs.in',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/divya-pandey-a90809279/' },
        { label: 'PILOT', href: '#pilot-form' },
        { label: 'SEC', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs/blob/main/SECURITY.md' },
        { label: 'MAIL', href: 'mailto:divya@origolabs.in?subject=Indra%20Finance%20OS%20Pilot' },
      ],
    },
  ],
}

export const LINKS = {
  source: `${BRAND.repo}`,
  release: `${BRAND.repo}/releases/tag/${BRAND.tag}`,
  guide: `${BRAND.repo}/blob/main/docs/USER_GUIDE.md`,
  localModels: `${BRAND.repo}/blob/main/docs/LOCAL_MODELS_AND_SETUP.md`,
  nexus: `${BRAND.repo}/blob/main/docs/NEXUS_AND_PROOF.md`,
  releaseNotes: `${BRAND.repo}/blob/main/RELEASE_NOTES.md`,
  video: './indra-v2-demo.mp4',
  film: './indra-v2-demo.mp4',
  xTrailer: './indra-v2-demo.mp4',
  sha256: `${BRAND.repo}/releases/download/${BRAND.tag}/SHA256SUMS.txt`,
  security: `${BRAND.repo}/blob/main/SECURITY.md`,
  notice: `${BRAND.repo}/blob/main/NOTICE.md`,
  hackathon: `${BRAND.repo}/blob/main/docs/INDEX.md`,
  validation: `${BRAND.repo}/blob/main/EVIDENCE.md`,
  limitations: `${BRAND.repo}/blob/main/docs/SECURITY_AND_PERMISSIONS.md`,
  evidence: `${BRAND.repo}/blob/main/EVIDENCE.md`,
  starterExample: `${BRAND.repo}/blob/main/docs/USER_GUIDE.md`,
  recordedRun: `${BRAND.repo}/blob/main/EVIDENCE.md`,
}

export const GITHUB_RELEASES_API = 'https://api.github.com/repos/Artyfowl1710/indra_Origo-Labs/releases?per_page=1'

export const RELEASE_CODENAMES = {
  'v1.8.0-rc.2': 'Setu',
  'v2.0.0-setu': 'Setu',
  'v2.0.1-setu': 'Setu',
}

export const DEFAULT_RELEASE = {
  tag: BRAND.tag,
  codename: RELEASE_CODENAMES[BRAND.tag] || '',
  name: `Indra ${BRAND.tag}`,
  isPrerelease: BRAND.tag.includes('-'),
  publishedAt: '',
  releaseUrl: LINKS.release,
  sha256Url: LINKS.sha256,
  filmUrl: LINKS.film,
  xTrailerUrl: LINKS.xTrailer,
  installer: null,
  portable: null,
  vsix: null,
}

export function extractCodename(tag, title) {
  const cleanTitle = String(title || '').trim()
  const match = cleanTitle.match(/[—–-]\s*([A-Za-z][A-Za-z0-9 ]{1,24})\s*$/)
  if (match && !/^rc\.?\d+$/i.test(match[1].trim())) {
    return match[1].trim()
  }
  return RELEASE_CODENAMES[tag] || ''
}

export function formatReleaseSize(bytes) {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) return ''
  const mb = bytes / (1024 * 1024)
  return mb >= 1 ? `${mb.toFixed(mb >= 10 ? 0 : 1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
}

export function parseGitHubRelease(raw) {
  const tag = String(raw?.tag_name || BRAND.tag).trim() || BRAND.tag
  const assets = Array.isArray(raw?.assets) ? raw.assets : []
  const pick = (predicate) => {
    const found = assets.find((a) => a?.name && a?.browser_download_url && predicate(String(a.name).toLowerCase()))
    return found ? { name: String(found.name), url: String(found.browser_download_url), size: Number(found.size || 0) } : null
  }
  const sha = pick((n) => n === 'sha256sums.txt')
  const film = pick((n) => n.includes('real-footage') && n.endsWith('.mp4'))
  const trailer = pick((n) => n.includes('trailer') && n.endsWith('.mp4'))

  return {
    tag,
    codename: extractCodename(tag, raw?.name),
    name: String(raw?.name || `Indra ${tag}`),
    isPrerelease: Boolean(raw?.prerelease ?? tag.includes('-')),
    publishedAt: String(raw?.published_at || ''),
    releaseUrl: String(raw?.html_url || `${BRAND.repo}/releases/tag/${tag}`),
    sha256Url: sha?.url || `${BRAND.repo}/releases/download/${tag}/SHA256SUMS.txt`,
    filmUrl: film?.url || LINKS.film,
    xTrailerUrl: trailer?.url || LINKS.xTrailer,
    installer: pick((n) => n.startsWith('indra-setup-') && n.endsWith('.exe')),
    portable: pick((n) => n.endsWith('-portable.zip')),
    vsix: null,
  }
}

export const NAV_SECTIONS = [
  { id: 'overview', index: '01', label: 'Overview' },
  { id: 'architecture', index: '02', label: 'Pipeline' },
  { id: 'philosophy', index: '03', label: 'ROI Estimator' },
  { id: 'workbench', index: '04', label: 'Workbench' },
  { id: 'workflow', index: '05', label: 'Workflow' },
  { id: 'recorded-run', index: '06', label: 'Proof & audit' },
  { id: 'integrations', index: '07', label: 'Ecosystem' },
  { id: 'builder', index: '08', label: 'Founders' },
  { id: 'tiers', index: '09', label: 'Plans' },
  { id: 'questions', index: '10', label: 'FAQ' },
  { id: 'download', index: '11', label: 'Book demo' },
  { id: 'pilot-form', index: '12', label: 'Contact us' },
  { id: 'blog', index: '13', label: 'Blog', href: './blog/' },
]

export const HERO_SCREENSHOTS = [
  {
    id: 'audit-ledger',
    file: 'finance-audit-log.jpg',
    label: 'Audit Trail',
    caption: 'Indra Finance OS — Tamper-proof signed audit log ready for DPDP & MCA Rule 11(g) (Interface preview).',
  },
  {
    id: 'gst-recon',
    file: 'finance-gst-recon.jpg',
    label: 'GST Reconciliation',
    caption: 'Indra Finance OS — GSTR-2B / IMS matching & Rule 88D alerts in isolated client folders (Interface preview).',
  },
  {
    id: 'bank-review',
    file: 'finance-bank-review.jpg',
    label: 'Bank Review',
    caption: 'Indra Finance OS — Balanced bank statement review ready for Tally Prime XML & Zoho Books CSV (Interface preview).',
  },
  {
    id: 'practice-light',
    file: 'finance-dashboard-light.jpg',
    label: 'Practice Dashboard',
    caption: 'Indra Finance OS — Light-mode overview across 100 SME clients (Interface preview).',
  },
]

export const PROBLEM_MARQUEE_ROW_1 = [
  'MANUAL BANK PDF ENTRY',
  '10TH–14TH GSTR-2B CRUNCH',
  'MISSED LUTs & WRONG SLABS',
  'OVERWORKED JUNIOR STAFF',
  'FOREIGN AI DATA LEAKS',
  'GUESSED RUPEE TOTALS',
]

export const PROBLEM_MARQUEE_ROW_2 = [
  'RULE 88D (DRC-01C) BLOCKS',
  '25–30 CLIENTS PER HEAD',
  'MISMATCHED ENTRIES',
  'TAX YEAR 2026-27 TDS ERRORS',
  'MISSING AUDIT LOGS',
  'HIGH CLOUD SERVER BILLS',
]

export const WORKBENCH_MODULES = [
  {
    num: '01',
    id: 'banks',
    title: 'Indian Bank PDF Parsing',
    description: 'Extracts narrations, UTRs, debits, credits, and running balances across HDFC, ICICI, SBI, and 25+ Indian bank statement formats using deterministic math.',
    capabilities: ['HDFC / ICICI / SBI', '25+ Bank Formats', 'Balance Checks', 'Zero Hallucinations'],
    image: 'finance-bank-review.jpg',
    alt: 'Indra Finance OS bank statement review interface preview',
    quote: '"Deterministic math — never guessed rupee totals."',
  },
  {
    num: '02',
    id: 'gst',
    title: 'GSTR-2B / IMS & Rule 88D',
    description: 'Reconciles purchase registers against GSTR-2B and IMS JSON files, flags mismatches, missed LUTs, wrong GST slabs, and Rule 88D (DRC-01C) ITC blocks.',
    capabilities: ['GSTR-2B & IMS Match', 'Rule 88D (DRC-01C)', 'LUT & Slab Flags', 'Dual RBAC Vault'],
    image: 'finance-gst-recon.jpg',
    secondaryImage: 'finance-dashboard-light.jpg',
    alt: 'Indra Finance OS GSTR-2B and IMS reconciliation interface preview',
    quote: '"Catch mismatches before the 10th-to-14th filing crunch."',
  },
  {
    num: '03',
    id: 'exports',
    title: 'TDS 2026-27 & Accounting Exports',
    description: 'Applies Tax Year 2026-27 TDS rules and prepares balanced entries ready for Tally Prime XML and Zoho Books CSV import.',
    capabilities: ['Tax Year 2026-27 TDS', 'Tally Prime XML', 'Zoho Books-Ready CSV', 'Human Review Gate'],
    image: 'finance-dashboard-light.jpg',
    secondaryImage: 'finance-bank-review.jpg',
    alt: 'Indra Finance OS practice overview and export interface preview',
    quote: '"Scale your team past 25–30 SME clients per head."',
  },
  {
    num: '04',
    id: 'audit',
    title: 'DPDP & MCA Rule 11(g) Audit',
    description: 'Runs in your own Mumbai cloud or on an office PC/Mac mini with tamper-proof digital signatures and zero foreign uploads.',
    capabilities: ['Private Cloud (Mumbai)', 'Office PC / Mac mini', 'Tamper-Proof Logs', 'DPDP Ready'],
    image: 'finance-audit-log.jpg',
    alt: 'Indra Finance OS tamper-proof audit trail interface preview',
    quote: '"Zero client financial data leaves your control."',
  },
]

export const WORKFLOW_STEPS = [
  {
    step: 'STEP 01',
    title: 'Pick Private Cloud or Office PC',
    summary: 'Run Indra Finance OS inside your own AWS Mumbai cloud account (under ₹3,500/month per 100 SMEs) or on a local office PC / Mac mini.',
  },
  {
    step: 'STEP 02',
    title: 'Drop In Bank PDFs & GST Files',
    summary: 'Add HDFC, ICICI, SBI, or 25+ bank statement formats along with GSTR-2B / IMS files and purchase registers into separate client folders.',
  },
  {
    step: 'STEP 03',
    title: 'Check GST, TDS & Balances Automatically',
    summary: 'Spots mismatches, missed LUTs, wrong GST slabs, Rule 88D credit blocks, and Tax Year 2026-27 TDS issues — held for your review.',
  },
  {
    step: 'STEP 04',
    title: 'Export Clean Books with Audit Proof',
    summary: 'Download balanced Tally Prime XML or Zoho Books-ready files, each saved with a tamper-proof log for DPDP and MCA Rule 11(g).',
  },
]

export const INTEGRATIONS = [
  {
    title: 'Indian Bank Statements',
    description: 'Reads messy multi-page digital and scanned statements and checks every running balance.',
    items: [['folder', 'HDFC Bank'], ['folder', 'ICICI Bank'], ['folder', 'State Bank of India'], ['rag', '25+ Formats']],
  },
  {
    title: 'GST, TDS & Accounting',
    description: 'Connects daily bookkeeping with GST portal checks and popular Indian accounting software.',
    items: [['sqlite', 'GSTR-2B / IMS'], ['embeddings', 'Rule 88D (DRC-01C)'], ['windows', 'Tally Prime XML'], ['python', 'Zoho Books CSV']],
  },
  {
    title: 'Private Setup Options',
    description: 'No foreign AI tools. Keep sensitive client financial records in India or inside your office.',
    items: [['cloud', 'AWS Mumbai Cloud'], ['server', 'Pay-As-You-Use'], ['local', 'Office PC / Mac mini'], ['setup', 'Guided Setup']],
  },
  {
    title: 'Privacy & Audit Trail',
    description: 'Separate client folders, staff permissions, and signed logs for stress-free statutory audits.',
    items: [['sqlite', 'Signed Logs'], ['embeddings', 'MCA Rule 11(g)'], ['folder', 'DPDP Ready'], ['telegram', 'Partner Sign-Off']],
  },
]

export const SOUL_CHARTER = [
  { code: '01', title: 'Exact math, zero guesswork', body: 'AI helps read messy documents; accounting rules verify every rupee and tax rate.' },
  { code: '02', title: 'Your data stays in India', body: 'Client statements stay inside your own Mumbai cloud or office computer.' },
  { code: '03', title: 'You approve before export', body: 'Nothing enters Tally Prime or Zoho Books until your team reviews and approves it.' },
  { code: '04', title: 'Audit-ready history', body: 'Every check, change, and export leaves a tamper-proof MCA Rule 11(g) record.' },
]

export const DEPLOYMENT_TIERS = {
  firmPlans: [
    {
      name: 'Mid-Size CA Firm',
      price: '₹15,000',
      period: 'PER MONTH · STARTING PLAN',
      tag: 'CA FIRMS',
      summary: 'Built for growing accounting teams automating monthly books, GST, and TDS without burning out staff.',
      features: [
        'HDFC, ICICI, SBI + 25 bank formats',
        'GSTR-2B / IMS & Rule 88D alerts',
        'Tax Year 2026-27 TDS checks',
        'Tally Prime XML & Zoho Books exports',
      ],
      cta: 'Book live demo',
      href: '#pilot-form',
    },
    {
      name: '100-SME 30-Day Pilot',
      price: '₹25,000',
      period: 'PER MONTH · 30-DAY PILOT',
      tag: 'RECOMMENDED',
      featured: true,
      summary: 'Try Indra Finance OS across up to 100 SME clients on real Indian bank PDFs and GSTR-2B files with full founder onboarding.',
      features: [
        'Up to 100 SME clients onboarded',
        'Private Mumbai cloud or office PC/Mac mini',
        'Under ₹3,500/mo cloud cost per 100 SMEs',
        'DPDP & MCA Rule 11(g) signed audit logs',
      ],
      cta: 'Start 100-SME pilot',
      href: '#pilot-form',
    },
    {
      name: 'Enterprise Practice',
      price: 'CUSTOM',
      period: 'MULTI-OFFICE & VOLUME',
      tag: 'DEDICATED SETUP',
      summary: 'Tailored deployment for large CA firms, CFO offices, and finance teams managing hundreds of entities.',
      features: [
        'Dedicated Mumbai cloud deployment',
        'Custom bank & software export formats',
        'Per-client staff access permissions',
        'Direct support & compliance SLA',
      ],
      cta: 'Talk to founders',
      href: '#pilot-form',
    },
  ],
  openSource: [
    {
      name: 'Open-Weights AI Model',
      price: '1,000+',
      period: 'HUGGING FACE DOWNLOADS',
      tag: 'OPEN WEIGHTS',
      summary: 'Indra builds on Origo Labs’ open-weights AI research trusted by teams worldwide.',
      features: [
        'Inspectable local model weights',
        'No lock-in to foreign AI APIs',
        'Runs on local GPU or CPU fallback',
        'NVIDIA Inception program member',
      ],
      cta: 'View GitHub & models',
      href: BRAND.repo,
    },
    {
      name: 'Core Agent Harness',
      price: 'MIT',
      period: 'PUBLIC REPOSITORY',
      tag: 'OPEN CORE',
      featured: true,
      summary: 'Explore the underlying verified engine, private folder permissions, and tamper-proof audit ledger.',
      features: [
        'Digitally signed audit logs',
        'Per-client access isolation',
        'Approval-first safety controls',
        'Architecture & security docs',
      ],
      cta: 'Inspect on GitHub',
      href: BRAND.repo,
    },
    {
      name: 'Hardware Setup Call',
      price: 'GUIDED',
      period: 'WITH ORIGO LABS',
      tag: 'LIVE DEMO',
      summary: 'Test Indra Finance OS live on your own sample Indian bank PDFs and GSTR-2B files.',
      features: [
        'Private cloud cost estimate',
        'Office PC / Mac mini hardware check',
        'Sample HDFC / ICICI / SBI run',
        'GST & accounting export walkthrough',
      ],
      cta: 'Schedule live run',
      href: '#pilot-form',
    },
  ],
}

export const QUESTIONS = [
  [
    'Where does sensitive client financial data live?',
    'Never on foreign AI tools. Indra Finance OS runs inside your own private cloud in Mumbai (AWS) or on a local office PC or Mac mini, keeping bank statements, GST files, and ledgers strictly under your control.',
  ],
  [
    'How do you make sure rupee amounts are always accurate?',
    'AI only helps read messy PDFs. All arithmetic, running balance checks, GST/IMS matching, Rule 88D alerts, and debit-credit balancing run through exact accounting rules — never AI guesswork.',
  ],
  [
    'Which Indian bank statement formats are supported?',
    'HDFC, ICICI, SBI, and 25+ additional Indian bank statement PDF formats, including messy multi-page digital and scanned statements.',
  ],
  [
    'What GST and TDS checks are built in?',
    'GSTR-2B / IMS reconciliation mismatch flags, Rule 88D (DRC-01C) ITC block alerts, missed LUT and wrong GST slab checks, plus Tax Year 2026-27 TDS rules.',
  ],
  [
    'Which accounting software does it work with?',
    'Indra prepares balanced XML vouchers ready to import directly into Tally Prime, as well as clean CSV export files formatted for Zoho Books and spreadsheet review.',
  ],
  [
    'Is it ready for DPDP and MCA Rule 11(g) audit trails?',
    'Yes. Every import, check, edit, and export creates a tamper-proof digitally signed log (Ed25519) inside your private cloud or office database, paired with separate folders and permissions for each client.',
  ],
  [
    'How much does it cost for 100 SME clients?',
    'With pay-as-you-use servers in AWS Mumbai, cloud hosting typically runs under ₹3,500/month per 100 SMEs. Our 30-day 100-SME pilot is ₹25,000/month, and mid-size CA firm plans start at ₹15,000/month.',
  ],
  [
    'How can we see it on our own files?',
    'Send a message below to book a quick live demo on real Indian bank PDFs and a GSTR-2B file — no obligation required.',
  ],
]
