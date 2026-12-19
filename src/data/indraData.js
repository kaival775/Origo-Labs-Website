export const CONTACT_EMAIL = 'origolabsbusiness@gmail.com'

export const BRAND = {
  name: 'Indra',
  org: 'Origo Labs',
  fullName: 'Indra by Origo Labs',
  tag: 'v1.8.0-rc.1',
  repo: 'https://github.com/Artyfowl1710/indra_Origo-Labs',
  handbookUrl: 'https://Artyfowl1710.github.io/indra_Origo-Labs/',
  founder: {
    name: 'Mihir Khatri',
    role: 'Founder & CEO',
    location: 'India',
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
      focus: 'Works on LLM inference, compression and reinforcement learning.',
      location: 'INDIA',
      monogram: 'MK',
      email: CONTACT_EMAIL,
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mihir-khatri-bbb57a37a/' },
        { label: 'GitHub', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs' },
        { label: 'WEB', href: 'https://artyfowl1710.github.io/' },
      ],
    },
    {
      id: 'ID 02',
      name: 'Kaivalya Sonawane',
      role: 'Co-Founder & CTO',
      focus: 'Builds Indra’s systems and full-stack applications.',
      location: 'INDIA',
      monogram: 'KS',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaivalya-sonawane/' },
        { label: 'GitHub', href: 'https://github.com/kaival775' },
        { label: 'ARCH', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs/blob/v1.8.0-rc.1/docs/handbook/architecture.md' },
        { label: 'MAIL', href: `mailto:${CONTACT_EMAIL}?subject=Indra%20CTO%20Inquiry` },
      ],
    },
    {
      id: 'ID 03',
      name: 'Divya Pandey',
      role: 'Co-Founder & CFO',
      focus: 'Leads finance and go-to-market planning for Indra.',
      location: 'INDIA',
      monogram: 'DP',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/divya-pandey-a90809279/' },
        { label: 'PILOT', href: '#pilot-form' },
        { label: 'SEC', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs/blob/v1.8.0-rc.1/SECURITY.md' },
        { label: 'MAIL', href: `mailto:${CONTACT_EMAIL}?subject=Indra%20Pilot%20%26%20Operations` },
      ],
    },
  ],
}

export const LINKS = {
  source: `${BRAND.repo}/tree/${BRAND.tag}`,
  release: `${BRAND.repo}/releases/tag/${BRAND.tag}`,
  guide: `${BRAND.repo}/blob/${BRAND.tag}/docs/handbook/`,
  video: 'https://youtu.be/VaGPMDl_C1Q?si=ZFUnSe6nXm66lEL0',
  film: `${BRAND.repo}/releases/download/${BRAND.tag}/Indra-real-footage-3min.mp4`,
  xTrailer: `${BRAND.repo}/releases/download/${BRAND.tag}/Indra-X-Launch-Trailer-75s.mp4`,
  sha256: `${BRAND.repo}/releases/download/${BRAND.tag}/SHA256SUMS.txt`,
  security: `${BRAND.repo}/blob/${BRAND.tag}/SECURITY.md`,
  notice: `${BRAND.repo}/blob/${BRAND.tag}/NOTICE.md`,
  hackathon: `${BRAND.repo}/blob/${BRAND.tag}/HACKATHON.md`,
  validation: `${BRAND.repo}/blob/${BRAND.tag}/VALIDATION.md`,
  limitations: `${BRAND.repo}/blob/${BRAND.tag}/docs/handbook/limitations.md`,
  evidence: `${BRAND.repo}/blob/${BRAND.tag}/docs/handbook/evidence.md`,
  starterExample: `${BRAND.repo}/tree/${BRAND.tag}/examples/atlas-checkout`,
  recordedRun: `${BRAND.repo}/tree/${BRAND.tag}/examples/recorded-run`,
}

export const GITHUB_RELEASES_API = 'https://api.github.com/repos/Artyfowl1710/indra_Origo-Labs/releases?per_page=1'

// Alphabetical Sanskrit codename map (fallback if a release title doesn't already include one).
export const RELEASE_CODENAMES = {
  'v1.8.0-rc.2': 'Setu',
  'v1.8.0': 'Vajra',
  'v1.9.0': 'Drishti',
  'v2.0.0': 'Tejas',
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
    // Keep existing v1.8.0-rc.1 demo film URLs if a newer release skips re-uploading videos.
    filmUrl: film?.url || LINKS.film,
    xTrailerUrl: trailer?.url || LINKS.xTrailer,
    installer: pick((n) => n.startsWith('indra-setup-') && n.endsWith('.exe')),
    portable: pick((n) => n.endsWith('-portable.zip')),
    vsix: pick((n) => n.endsWith('.vsix')),
  }
}

export const NAV_SECTIONS = [
  { id: 'overview', index: '01', label: 'Overview' },
  { id: 'architecture', index: '02', label: 'Architecture' },
  { id: 'philosophy', index: '03', label: 'Estimator' },
  { id: 'workbench', index: '04', label: 'Workbench' },
  { id: 'workflow', index: '05', label: 'Process' },
  { id: 'recorded-run', index: '06', label: 'Performance & proof' },
  { id: 'integrations', index: '07', label: 'Integrations' },
  { id: 'builder', index: '08', label: 'Founders' },
  { id: 'tiers', index: '09', label: 'Access' },
  { id: 'questions', index: '10', label: 'FAQ' },
  { id: 'download', index: '11', label: 'Get Indra' },
  { id: 'pilot-form', index: '12', label: 'Contact us' },
  { id: 'blog', index: '13', label: 'Blog', href: './blog/' },
]

export const HERO_SCREENSHOTS = [
  {
    id: 'formal-poster',
    file: 'formal-video-poster.jpg',
    label: 'Demo',
    caption: 'A recorded walkthrough of Indra on Windows.',
  },
  {
    id: 'projects',
    file: 'projects.webp',
    label: 'Projects',
    caption: 'Scoped project folder access & explicit goal gates.',
  },
  {
    id: 'knowledge',
    file: 'knowledge.webp',
    label: 'Knowledge',
    caption: 'Local document retrieval with embeddings.',
  },
  {
    id: 'real-tests',
    file: 'real-tests.webp',
    label: 'Evidence',
    caption: 'Recorded verification log.',
  },
]

export const PROBLEM_MARQUEE_ROW_1 = [
  'UNSCOPED DRIVE ACCESS',
  'HOST-SHELL FALLBACK',
  'UNVERIFIED CODE CLAIMS',
  'STALE CITATIONS',
  'HIDDEN EGRESS',
  'OPAQUE LOGS',
]

export const PROBLEM_MARQUEE_ROW_2 = [
  'UNVERIFIED MODELS',
  'BLIND AUTO-APPROVAL',
  'FAKE TEST PASSES',
  'INJECTION DRIFT',
  'EXPOSED SECRETS',
  'LOST PROVENANCE',
]

export const WORKBENCH_MODULES = [
  {
    num: '01',
    id: 'projects',
    title: 'Scoped Projects & Goals',
    description: 'Grant one folder via the native picker. Require human review and Docker isolation before edits execute.',
    capabilities: ['Folder Bridge', 'Goal Gates', 'Docker Sandbox', 'Human Review'],
    image: 'projects.webp',
    alt: 'Indra Projects and goal setting workbench interface',
    quote: '"The harness owns permissions — never the model."',
  },
  {
    num: '02',
    id: 'knowledge',
    title: 'Offline Knowledge',
    description: 'Use RAG to find relevant passages in your files. Flag suspicious instructions before indexing.',
    capabilities: ['Embeddings', 'Hybrid search', 'Quarantine', 'Source references'],
    image: 'retrieval.webp',
    secondaryImage: 'knowledge.webp',
    alt: 'Indra Knowledge hybrid retrieval and source review interface',
    quote: '"Passed offline retrieval with outbound HTTP forbidden."',
  },
  {
    num: '03',
    id: 'routing',
    title: 'Local and cloud models',
    description: 'Connect a compatible provider or ask us to set up a local model for your team.',
    capabilities: ['Local models', 'Cloud APIs', 'Guided setup', 'Vision models'],
    image: 'routing.webp',
    secondaryImage: 'real-model.webp',
    alt: 'Indra Auto Routing and Model Settings interface',
    quote: '"Refuses launch if any model file or signature fails."',
  },
  {
    num: '04',
    id: 'artifacts',
    title: 'Artifacts & Audit Ledger',
    description: 'Inspect generated files, regression logs, SQLite hash chains, and voice themes before sharing work.',
    capabilities: ['Artifact Preview', 'Hash-Chained Audit', 'SQLite Safety', '3 Voice Themes'],
    image: 'artifacts.webp',
    voiceVariants: [
      { id: 'artifacts', label: 'Artifacts', file: 'artifacts.webp' },
      { id: 'voice-teal', label: 'Teal', file: 'voice-teal.webp' },
      { id: 'voice-light', label: 'Light', file: 'voice-light.webp' },
      { id: 'voice-ember', label: 'Ember', file: 'voice-ember.webp' },
    ],
    alt: 'Indra Artifact Subsystem previewing a generated PowerPoint presentation',
    quote: '"Inspectable provenance over black-box promises."',
  },
]

export const WORKFLOW_STEPS = [
  {
    step: 'STEP 01',
    title: 'Grant Narrow Folder',
    summary: 'Select a single project directory through the isolated Electron bridge — never your full drive.',
  },
  {
    step: 'STEP 02',
    title: 'Establish Baseline',
    summary: 'Index approved files for retrieval and run existing tests before making changes.',
  },
  {
    step: 'STEP 03',
    title: 'Approve Every Action',
    summary: 'Review proposed edits and Docker commands with mandatory human approval after untrusted text.',
  },
  {
    step: 'STEP 04',
    title: 'Verify & Export Proof',
    summary: 'Inspect generated artifacts, rerun the verifier, and check SHA-256 checksums and Audit logs.',
  },
]

export const INTEGRATIONS = [
  {
    title: 'Models & providers',
    description: 'Run AI on your machine, connect a private server or bring a compatible cloud API.',
    items: [['local', 'Local models'], ['cloud', 'Cloud APIs'], ['server', 'Private servers'], ['setup', 'Guided setup']],
  },
  {
    title: 'Project knowledge',
    description: 'Search approved documents and trace answers back to the source files.',
    items: [['folder', 'Project files'], ['embeddings', 'Embeddings'], ['rag', 'Project RAG'], ['sqlite', 'SQLite']],
  },
  {
    title: 'Desktop & execution',
    description: 'Work in the Windows app and run approved commands in isolated containers.',
    items: [['windows', 'Windows x64'], ['electron', 'Electron'], ['python', 'Python 3.13'], ['docker', 'Docker']],
  },
  {
    title: 'Remote access',
    description: 'Pair your phone to check in on tasks through an authorized chat or private connection.',
    items: [['telegram', 'Telegram'], ['whatsapp', 'WhatsApp'], ['tailscale', 'Tailscale'], ['phone', 'Phone bridge']],
  },
]

export const SOUL_CHARTER = [
  { code: '01', title: 'Evidence before confidence', body: 'Back each claim with a test, a log or a source.' },
  { code: '02', title: 'You control permissions', body: 'Only you can approve changes to your files.' },
  { code: '03', title: 'Small, reversible steps', body: 'Keep changes small enough to review and undo.' },
  { code: '04', title: 'Reviewable results', body: 'Inspect the checks and evidence behind each run.' },
]

export const DEPLOYMENT_TIERS = {
  openSource: [
    {
      name: 'Community Source',
      price: 'FREE',
      period: 'MIT LICENSE',
      tag: 'PUBLIC REPO',
      summary: 'Inspect source, run 310+ regressions, and build locally.',
      features: [
        'Full desktop & runtime source',
        '310+ regression test suite',
        'Reproducible workflow example',
        '17-page user handbook',
      ],
      cta: 'Clone on GitHub',
      href: BRAND.repo,
    },
    {
      name: 'Windows x64 RC.1',
      price: 'v1.8.0',
      period: 'INSTALLER + PORTABLE',
      tag: 'POPULAR',
      featured: true,
      summary: 'Includes Python, Node and local document retrieval.',
      features: [
        'SHA256SUMS.txt verified builds',
        'RAG with local embeddings',
        'Local models or a cloud API',
        'One-op review & Docker sandbox',
      ],
      cta: 'Windows release & checksums',
      href: LINKS.release,
    },
    {
      name: 'Local AI setup',
      price: 'GUIDED',
      period: 'WITH ORIGO LABS',
      tag: 'SETUP HELP',
      summary: 'We’ll set up Indra on your hardware and help you choose a model that fits your work.',
      features: [
        'Hardware and model selection',
        'Local model installation',
        'RAG and embedding setup',
        'Testing with your project files',
      ],
      cta: 'Request local setup',
      href: '#pilot-form',
    },
  ],
  pilot: [
    {
      name: 'Guided Replay',
      price: 'OPEN',
      period: 'SELF-GUIDED',
      tag: 'SANDBOXED',
      summary: 'Try a recorded workflow on your own PC.',
      features: [
        'Copy the starter project',
        'Compare recorded outputs',
        'Verify exit-0 test pass',
        'Inspect Audit ledger',
      ],
      cta: 'Open Walkthrough',
      href: `${LINKS.guide}judges.md`,
    },
    {
      name: 'Scoped Workflow Pilot',
      price: 'BESPOKE',
      period: 'WITH CO-FOUNDERS',
      tag: 'DIRECT TEAM',
      featured: true,
      summary: 'Work with Mihir Khatri, Kaivalya Sonawane & Divya Pandey on one measurable workflow.',
      features: [
        'Single task & clear owner',
        'Local or hosted model setup',
        'Quality & latency baselines',
        'Explicit approval boundaries',
      ],
      cta: 'Request Pilot Outline',
      href: '#pilot-form',
    },
    {
      name: 'Windows Testers',
      price: 'COMMUNITY',
      period: 'VALIDATION',
      tag: 'HELP VERIFY',
      summary: 'Test the RC.1 installer on a clean Windows x64 machine.',
      features: [
        'Fresh-profile cold launch',
        'Embedding runtime check',
        'Local model connection test',
        'Sanitized GitHub feedback',
      ],
      cta: 'Read Testing Guide',
      href: `${LINKS.guide}testing.md`,
    },
  ],
}

export const QUESTIONS = [
  [
    'What is Indra by Origo Labs?',
    'An open-source AI workstation for Windows x64 built by Mihir Khatri, Kaivalya Sonawane, and Divya Pandey. Index local docs, connect local or hosted models, approve actions, and inspect test results.',
  ],
  [
    'Can I resume an Indra conversation after restarting?',
    'The latest source restores saved history for the same conversation when the dashboard sends none. Switching models clears incompatible reasoning and repairs incomplete tool exchanges.',
  ],
  [
    'Can I limit what local document search returns?',
    'Yes. The local workstation API supports folder rules for readable passages, metadata only or no result. Session-specific temporary documents are excluded from other sessions.',
  ],
  [
    'Why is the Windows installer unsigned and how do I verify it?',
    'v1.8.0-rc.1 is an open-source release candidate while code signing and second-PC testing proceed. Compare your download against SHA256SUMS.txt before running.',
  ],
  [
    'Can I run Indra completely offline?',
    'Yes. Use local embeddings and a local model with cloud connectors turned off. We can help you set this up on your hardware.',
  ],
  [
    'Do my documents or secrets leave my computer?',
    'Indexing stays on your PC. Hosted models receive the prompts, conversation history and excerpts you send. Connected services may also receive data for their tasks.',
  ],
  [
    'How does Indra prevent silent file damage or host-shell bypasses?',
    'You grant one narrow folder via the native picker. Docker execution never falls back to unrestricted host shells, and untrusted text triggers fresh human review.',
  ],
  [
    'What is the open-source lineage of Indra?',
    'Indra’s integration and workbench are MIT-licensed by Origo Labs, building on Indra_lok and Nous Research’s MIT-licensed Hermes framework with notices retained.',
  ],
]
