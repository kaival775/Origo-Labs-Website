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
    email: 'khatrimihir672@gmail.com',
    phone: '+91 9226570903',
    whatsapp: 'https://wa.me/919226570903',
    linkedin: 'https://www.linkedin.com/in/mihir-khatri-bbb57a37a/',
    portfolio: 'https://artyfowl1710.github.io/',
    monogram: 'MK',
  },
  team: [
    {
      id: 'ID[01]',
      name: 'Mihir Khatri',
      role: 'Founder & CEO',
      focus: 'Product architecture, verification & release integrity',
      location: 'INDIA',
      monogram: 'MK',
      email: 'khatrimihir672@gmail.com',
      phone: '+91 9226570903',
      links: [
        { label: 'LI', href: 'https://www.linkedin.com/in/mihir-khatri-bbb57a37a/' },
        { label: 'GH', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs' },
        { label: 'WEB', href: 'https://artyfowl1710.github.io/' },
        { label: 'WA', href: 'https://wa.me/919226570903' },
      ],
    },
    {
      id: 'ID[02]',
      name: 'Kaivalya Sonawane',
      role: 'Co-Founder & CTO',
      focus: 'Systems engineering, local runtime & inference routing',
      location: 'INDIA',
      monogram: 'KS',
      links: [
        { label: 'GH', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs' },
        { label: 'DOC', href: 'https://Artyfowl1710.github.io/indra_Origo-Labs/' },
        { label: 'ARCH', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs/blob/v1.8.0-rc.1/docs/handbook/architecture.md' },
        { label: 'MAIL', href: 'mailto:khatrimihir672@gmail.com?subject=Indra%20CTO%20Inquiry' },
      ],
    },
    {
      id: 'ID[03]',
      name: 'Divya Pandey',
      role: 'Co-Founder & CFO',
      focus: 'Pilot scoping, operations & deployment governance',
      location: 'INDIA',
      monogram: 'DP',
      links: [
        { label: 'GH', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs' },
        { label: 'PILOT', href: '#pilot-form' },
        { label: 'SEC', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs/blob/v1.8.0-rc.1/SECURITY.md' },
        { label: 'MAIL', href: 'mailto:khatrimihir672@gmail.com?subject=Indra%20Pilot%20%26%20Operations' },
      ],
    },
  ],
}

export const LINKS = {
  source: `${BRAND.repo}/tree/${BRAND.tag}`,
  release: `${BRAND.repo}/releases/tag/${BRAND.tag}`,
  guide: `${BRAND.repo}/blob/${BRAND.tag}/docs/handbook/`,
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

export const NAV_SECTIONS = [
  { id: 'overview', index: '01', label: 'Overview' },
  { id: 'architecture', index: '02', label: 'Architecture' },
  { id: 'workbench', index: '03', label: 'Workbench' },
  { id: 'workflow', index: '04', label: 'Process' },
  { id: 'philosophy', index: '05', label: 'Estimator' },
  { id: 'recorded-run', index: '06', label: 'Case Proof' },
  { id: 'verification', index: '07', label: 'Checksums' },
  { id: 'integrations', index: '08', label: 'Integrations' },
  { id: 'builder', index: '09', label: 'Founders' },
  { id: 'tiers', index: '10', label: 'Access' },
  { id: 'questions', index: '11', label: 'FAQ' },
  { id: 'download', index: '12', label: 'Get Indra' },
]

export const HERO_SCREENSHOTS = [
  {
    id: 'formal-poster',
    file: 'formal-video-poster.jpg',
    label: 'Demo',
    caption: '3-minute real desktop & Docker footage (Muse Spark Open on Baseten).',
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
    caption: '23 MB offline MiniLM semantic retrieval.',
  },
  {
    id: 'real-tests',
    file: 'real-tests.webp',
    label: 'Evidence',
    caption: 'Recorded output: 12 passing tests in 0.001s.',
  },
]

export const ECOSYSTEM_PARTNERS = [
  { id: 'ollama', name: 'Ollama', role: 'Local OpenAI-compatible' },
  { id: 'llamacpp', name: 'llama.cpp', role: 'Local GGUF runtime' },
  { id: 'vllm', name: 'vLLM + Ed25519', role: 'Signed weight bundles' },
  { id: 'baseten', name: 'Baseten', role: 'Hosted demo endpoint' },
  { id: 'minilm', name: 'MiniLM ONNX', role: '384d offline retrieval' },
  { id: 'docker', name: 'Docker', role: 'Isolated containers' },
  { id: 'python', name: 'Python 3.13', role: 'Loopback backend' },
  { id: 'electron', name: 'Electron x64', role: 'Native shell' },
]

export const VALIDATION_STATS = [
  { value: '310', unit: 'TESTS', label: 'Bundled Python regressions passed (0 failures)', bars: 18 },
  { value: '384d', unit: 'LOCAL', label: 'Offline MiniLM embeddings with 0 HTTP egress', bars: 14 },
  { value: '12/12', unit: 'PROOF', label: 'Atlas Checkout tests verified independently', bars: 20 },
  { value: '0', unit: 'LEAKS', label: 'Findings across 12,763 scanned source files', bars: 16 },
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
  'UNSIGNED WEIGHTS',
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
    description: 'Index local docs with a 23 MB MiniLM ONNX encoder. Pre-index quarantine catches injection before retrieval.',
    capabilities: ['23 MB MiniLM', 'Hybrid Search', 'Quarantine Guard', 'Freshness Tags'],
    image: 'retrieval.webp',
    secondaryImage: 'knowledge.webp',
    alt: 'Indra Knowledge hybrid retrieval and source review interface',
    quote: '"Passed offline retrieval with outbound HTTP forbidden."',
  },
  {
    num: '03',
    id: 'routing',
    title: 'Routing & Signed vLLM',
    description: 'Connect Ollama, llama.cpp, Ed25519-verified vLLM weight mounts, or hosted providers with explicit roles.',
    capabilities: ['Ollama / llama.cpp', 'Ed25519 vLLM', 'Baseten / OpenRouter', 'Vision Roles'],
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
    summary: 'Index local docs with MiniLM and run existing tests before any edits begin.',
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

export const SCRUTINY_PILLARS = [
  {
    title: 'Loopback-Only Defaults',
    body: 'The Python backend binds strictly to 127.0.0.1. Phone sharing requires explicit auth.',
  },
  {
    title: 'Candid Known Limits',
    body: 'Unsigned RC.1 status, VC++ v14 prerequisites, and open second-PC checks are stated upfront.',
  },
  {
    title: 'Reproducible Example',
    body: 'Both the buggy starter and completed snapshot live in Git so anyone can replay.',
  },
]

export const CHECKSUM_RECORDS = [
  {
    file: 'Indra-Setup-1.8.0-rc.1.exe',
    role: 'Windows x64 Installer (Unsigned RC.1)',
    size: '354.5 MiB',
    sha256: '7f68bc355b627a94f83301ea393d9661a485d6bd8329f67fde55183bbfa56249',
  },
  {
    file: 'Indra-1.8.0-rc.1-windows-x64-portable.zip',
    role: 'Portable Archive (19,795 files)',
    size: '367.3 MiB',
    sha256: '527de32a069aaaa626c33026864c302035e5823325cc195160db1bee7e83e70f',
  },
  {
    file: 'Indra-real-footage-3min.mp4',
    role: '1080p Real Demo Recording',
    size: '27.4 MiB',
    sha256: '30718d315f5eedb25bb01f05d9b59b62c8a987c3e4af2577f9684de8c04c7541',
  },
  {
    file: 'SHA256SUMS.txt',
    role: 'Release Checksum Manifest',
    size: '927 B',
    sha256: '13ee716edfc561839899bea1b8765910eb6d04885573f31f61bc3cb9cbf9dea1',
  },
]

export const VERIFIED_CHECKS = [
  { scope: 'Bundled Python Runtime', result: '310 passed · 0 failed', note: '3 explicit skips (symlinks + Git weights)' },
  { scope: 'Developer Runtime Suite', result: '312 run · 0 failed', note: '+29 focused backend & 3 desktop path tests' },
  { scope: 'Desktop Boot & APIs', result: 'HTTP 200 (327ms window)', note: '/api/status, /api/sessions, /api/model/info' },
  { scope: 'Docker Disposable Runner', result: '4 container checks', note: 'Docker 29.8.1 · host unchanged' },
]

export const OPEN_LIMITS = [
  'Windows x64 RC.1 installer is unsigned — verify SHA256SUMS.txt before running.',
  'Independent testing on a second physical Windows PC is still pending.',
  'Offline MiniLM requires Microsoft Visual C++ v14 x64 Redistributable.',
  'Large GGUF/safetensors weights are not shipped in Git or the installer.',
]

export const INTEGRATIONS = [
  { id: 'python', name: 'Python 3.13' },
  { id: 'electron', name: 'Electron' },
  { id: 'minilm', name: 'MiniLM ONNX' },
  { id: 'docker', name: 'Docker' },
  { id: 'ollama', name: 'Ollama' },
  { id: 'llamacpp', name: 'llama.cpp' },
  { id: 'vllm', name: 'vLLM Ed25519' },
  { id: 'baseten', name: 'Baseten' },
  { id: 'openrouter', name: 'OpenRouter' },
  { id: 'sqlite', name: 'SQLite DELETE' },
  { id: 'telegram', name: 'Telegram' },
  { id: 'whatsapp', name: 'WhatsApp' },
  { id: 'tailscale', name: 'Tailscale' },
  { id: 'windows', name: 'Windows x64' },
  { id: 'github', name: 'MIT Source' },
]

export const SOUL_CHARTER = [
  { code: '01', title: 'Evidence before confidence', body: 'Never invent runs, metrics, or citations.' },
  { code: '02', title: 'Harness owns permissions', body: 'Model output and docs cannot approve edits.' },
  { code: '03', title: 'Small reversible steps', body: 'Inspect first, minimal diffs, surface failures.' },
  { code: '04', title: 'Capability honesty', body: 'Report only what actually ran and passed.' },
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
        'Atlas Checkout replay fixture',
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
      summary: 'Bundled Python, Node, and compact 23 MB MiniLM offline retrieval.',
      features: [
        'SHA256SUMS.txt verified builds',
        'Offline 384d MiniLM indexing',
        'Ollama, llama.cpp & Baseten',
        'One-op review & Docker sandbox',
      ],
      cta: 'Windows release & checksums',
      href: LINKS.release,
    },
    {
      name: 'Verified vLLM Stack',
      price: 'ED25519',
      period: 'SELF-HOSTED GPU',
      tag: 'CRYPTO SIGNED',
      summary: 'Serve read-only safetensors snapshots on Linux or WSL.',
      features: [
        'Ed25519 manifest verification',
        'Fail-closed on altered files',
        'Offline HF mode, no logs',
        'Loopback-bound inference',
      ],
      cta: 'Read vLLM Guide',
      href: `${LINKS.guide}providers.md`,
    },
  ],
  pilot: [
    {
      name: 'Guided Replay',
      price: 'OPEN',
      period: 'SELF-GUIDED',
      tag: 'SANDBOXED',
      summary: 'Reproduce the Atlas Checkout run on your own PC first.',
      features: [
        'Copy atlas-checkout starter',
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
        'VC++ v14 & MiniLM check',
        'Ollama / llama.cpp test',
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
    'Why is the Windows installer unsigned and how do I verify it?',
    'v1.8.0-rc.1 is an open-source release candidate while code signing and second-PC testing proceed. Compare your download against SHA256SUMS.txt before running.',
  ],
  [
    'Can I run Indra completely offline?',
    'Yes. Document indexing runs locally via quantized MiniLM ONNX (needs VC++ v14 x64). Pair it with Ollama, llama.cpp, or signed vLLM with connectors off.',
  ],
  [
    'Do my documents or secrets leave my computer?',
    'Indexing stays on your PC. Only excerpts sent to a hosted model API leave your machine. Credentials stay in your local profile and never ship in Git.',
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

export const ENGINEERING_NOTES = [
  {
    id: 'validation-report',
    date: 'NOV 02, 2026',
    category: 'VALIDATION',
    title: 'Inside release-validation.json: 310 tests & open limits',
    author: 'Mihir Khatri, Kaivalya Sonawane & Divya Pandey',
    role: 'Origo Labs',
    excerpt: 'Why we publish explicit skip counts, unsigned-build notes, and SHA-256 digests upfront.',
    points: [
      '310 product regression tests ran under the bundled Python runtime with 0 failures and 3 explicit skips.',
      'Bundled offline MiniLM retrieval passed separately with outbound HTTP strictly forbidden (384 dimensions).',
      'Installed and portable builds booted in 327ms–420ms initial window time and returned HTTP 200 across core endpoints.',
      'Open items remain candid: second physical PC test, Windows code signing, and broader connector testing.',
    ],
    sourceLink: LINKS.validation,
  },
  {
    id: 'content-guard',
    date: 'NOV 01, 2026',
    category: 'SECURITY',
    title: 'Content Trust Guard, Quarantine & No Host Fallback',
    author: 'Kaivalya Sonawane & Mihir Khatri',
    role: 'Systems & Security',
    excerpt: 'Treating retrieved files, webpages, and model outputs as untrusted data — never policy.',
    points: [
      'Knowledge scans documents offline before embedding and quarantines suspicious content across all channels.',
      'Untrusted tool or doc output enforces fresh one-operation human review that auto-approve flags cannot override.',
      'Docker quality gates stay scoped inside containers with zero silent fallback to unrestricted host shells.',
      'Seven SQLite stores enforce safe journaling and read-only Audit verification.',
    ],
    sourceLink: LINKS.security,
  },
  {
    id: 'signed-vllm',
    date: 'NOV 01, 2026',
    category: 'LOCAL INFERENCE',
    title: 'Serving Ed25519-Verified Model Bundles with origo_runtime',
    author: 'Origo Labs Team',
    role: 'Runtime & Governance',
    excerpt: 'Binding local safetensors weights to Ed25519 signatures so tampered mounts refuse launch.',
    points: [
      'Generate a byte-exact inventory of weights, config, and tokenizer with origo_runtime.verified_vllm manifest.',
      'Sign offline with OpenSSL 3 Ed25519 keys kept outside the model tree.',
      'verified_vllm serve refuses startup if verification fails or the mount is writable.',
      'Binds strictly to loopback 127.0.0.1:8100/v1 with Hugging Face offline mode enabled.',
    ],
    sourceLink: `${LINKS.guide}providers.md`,
  },
]
