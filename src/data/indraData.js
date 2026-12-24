export const CONTACT_EMAIL = 'origolabs-business@origolabs.in'

export const BRAND = {
  name: 'Indra',
  org: 'Origo Labs',
  fullName: 'Indra by Origo Labs',
  tag: 'v2.0.0-setu',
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
      email: 'mihir@origolabs.in',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mihir-khatri-bbb57a37a/' },
        { label: 'GitHub', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs' },
        { label: 'WEB', href: 'https://artyfowl1710.github.io/' },
        { label: 'MAIL', href: 'mailto:mihir@origolabs.in?subject=Indra%20CEO%20Inquiry' },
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
        { label: 'ARCH', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs/blob/main/docs/ARCHITECTURE.md' },
        { label: 'MAIL', href: 'mailto:kaivalya@origolabs.in?subject=Indra%20CTO%20Inquiry' },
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
        { label: 'SEC', href: 'https://github.com/Artyfowl1710/indra_Origo-Labs/blob/main/SECURITY.md' },
        { label: 'MAIL', href: 'mailto:divya@origolabs.in?subject=Indra%20Pilot%20%26%20Operations' },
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
  xTrailer: './indra-launch-ad.mp4',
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

// Alphabetical Sanskrit codename map (fallback if a release title doesn't already include one).
export const RELEASE_CODENAMES = {
  'v1.8.0-rc.2': 'Setu',
  'v2.0.0-setu': 'Setu',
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
    label: 'Launch Film',
    caption: 'Indra v2.0.0-setu — 44s launch film & real Windows footage.',
  },
  {
    id: 'projects',
    file: 'projects.webp',
    label: 'Local AI',
    caption: 'pulsepay-checkout running local indra-k2-horizon with [R1] citations.',
  },
  {
    id: 'knowledge',
    file: 'knowledge.webp',
    label: 'Knowledge',
    caption: 'Knowledge Vault cited search (5.35 ms) with Dual RBAC.',
  },
  {
    id: 'real-tests',
    file: 'real-tests.webp',
    label: 'Evidence',
    caption: 'All 3 unit tests verified passing in 1m 11s with full tool trace.',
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
    title: 'Scoped Projects, VS Code & Docker',
    description: 'Grant one folder via the native picker, review live side-by-side diffs in VS Code Companion (Review or Auto mode), and isolate execution inside real Docker containers.',
    capabilities: ['VS Code Companion', 'Docker Sandbox', 'Ask / Allow / Turbo', 'Computer Use'],
    image: 'projects.webp',
    alt: 'Indra Projects and local model workbench interface',
    quote: '"The harness owns permissions — never the model."',
  },
  {
    num: '02',
    id: 'knowledge',
    title: 'Knowledge Vault & Dual RBAC',
    description: 'Index docs and runnable code separately (execution-only scripts never pollute prose answers) with SQL-enforced Dual RBAC rules for both your local agent and org peers.',
    capabilities: ['5.35 ms Citations', 'Dual RBAC Matrix', 'read / exec / denied', 'OCR & Quarantine'],
    image: 'retrieval.webp',
    secondaryImage: 'knowledge.webp',
    alt: 'Indra Knowledge Vault cited search and Dual RBAC interface',
    quote: '"Unlisted peer paths always fail closed to denied."',
  },
  {
    num: '03',
    id: 'routing',
    title: 'Models, Auto Routing & Analytics',
    description: 'Run llama.cpp, Ollama, vLLM, or K2-Horizon-3.7B v2 locally alongside 16 masked cloud providers, Mixture of Agents presets, specialist Auto Routing, and token Analytics.',
    capabilities: ['Local & Cloud', 'Mixture of Agents', 'Auto Routing', '16 Masked Keys'],
    image: 'routing.webp',
    secondaryImage: 'real-model.webp',
    alt: 'Indra Auto Routing and Model Settings interface',
    quote: '"Switch models mid-task without losing project context."',
  },
  {
    num: '04',
    id: 'artifacts',
    title: 'Nexus & Proof, Audit & Peers',
    description: 'Verify every tool call in an Ed25519 + SHA-256 hash-chained ledger, inspect Nexus Proof Cards & Failure Museum guardrails, and collaborate via RBAC-enforced Peers federation.',
    capabilities: ['SHA-256 + Ed25519', 'Nexus Proof Cards', 'Peers Federation', 'Dark & Light UI'],
    image: 'artifacts.webp',
    voiceVariants: [
      { id: 'artifacts', label: 'VS Code Diff', file: 'artifacts.webp' },
      { id: 'voice-teal', label: 'Workspace', file: 'voice-teal.webp' },
      { id: 'voice-light', label: 'Light Theme', file: 'voice-light.webp' },
      { id: 'voice-ember', label: 'Docker', file: 'voice-ember.webp' },
    ],
    alt: 'Indra v2.0.0-setu VS Code side-by-side diff, workspace, light theme, and Docker sandbox',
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
    title: 'Models & routing',
    description: 'Run small local models or connect 16 masked cloud providers with Auto Routing and Mixture of Agents.',
    items: [['local', 'llama.cpp / K2'], ['server', 'Ollama / vLLM'], ['cloud', 'OpenRouter / APIs'], ['setup', 'Auto Routing']],
  },
  {
    title: 'Knowledge, Skills & MCP',
    description: 'Dual RBAC search, 27 bundled skills, 95 MCP tool connectors, Automations, and Event Hooks.',
    items: [['embeddings', 'Dual RBAC RAG'], ['folder', '27 Bundled Skills'], ['rag', '95 MCP Servers'], ['sqlite', 'Audit & Proof']],
  },
  {
    title: 'Editor, Sandbox & Desktop',
    description: 'Native Windows app with VS Code Companion diffs, live Docker Sandbox containers, and Computer Use.',
    items: [['windows', 'VS Code Companion'], ['docker', 'Docker Sandbox'], ['electron', 'Computer Use'], ['python', 'Multi-Lang UI']],
  },
  {
    title: 'Remote channels & Peers',
    description: 'Approve senders via Pairing & Access, message Indra anywhere, or link teammates via Peers federation.',
    items: [['telegram', 'Telegram / Discord'], ['whatsapp', 'WhatsApp / Signal'], ['tailscale', 'Slack / Teams / Mail'], ['phone', 'Peers Federation']],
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
      summary: 'Inspect the full desktop & runtime source and build locally.',
      features: [
        'Full desktop & runtime source',
        '27 bundled compact skills',
        '95 MCP tool connector catalog',
        'Architecture & setup docs',
      ],
      cta: 'Clone on GitHub',
      href: BRAND.repo,
    },
    {
      name: 'Windows x64 · Setu',
      price: 'v2.0.0',
      period: 'INSTALLER + PORTABLE',
      tag: 'LATEST',
      featured: true,
      summary: 'Local-first Windows workstation with VS Code, Docker, Nexus & Proof, and Peers.',
      features: [
        'SHA256SUMS.txt verified builds',
        'Local models + 16 cloud providers',
        'Docker Sandbox & Computer Use',
        'Ed25519 audit logs & Dual RBAC',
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
      cta: 'Open Nexus & Proof Guide',
      href: LINKS.nexus,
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
      summary: 'Test v2.0.0-setu on a clean Windows x64 machine.',
      features: [
        'Fresh-profile cold launch',
        'Local model (llama.cpp / Ollama)',
        'Docker Sandbox & VS Code check',
        'Sanitized GitHub feedback',
      ],
      cta: 'Read Release Notes',
      href: LINKS.releaseNotes,
    },
  ],
}

export const QUESTIONS = [
  [
    'What is Indra by Origo Labs?',
    'An open-source AI workstation and verified agent harness (v2.0.0-setu) for Windows x64 built by Mihir Khatri, Kaivalya Sonawane, and Divya Pandey. Run local models or cloud APIs with VS Code Companion, Docker Sandbox, Dual RBAC, 27 bundled skills, 95 MCP connectors, Nexus & Proof, and Peers federation.',
  ],
  [
    'Can I resume an Indra conversation and switch models mid-task?',
    'Yes. Indra restores saved local history per project after restarts, and switching between local and cloud models clears incompatible reasoning and repairs incomplete tool exchanges.',
  ],
  [
    'How do Dual RBAC and the signed audit ledger work?',
    'Knowledge Vault applies SQL-level Dual RBAC rules separately for your local agent and connected Peers (read_allowed, execute_without_view, or denied — unlisted peer paths fail closed). Every model call, tool run, and approval is logged in an Ed25519 + SHA-256 hash-chained ledger without copying raw prompts or API keys.',
  ],
  [
    'Why is the Windows installer unsigned and how do I verify it?',
    'v2.0.0-setu is distributed without an OV/EV Authenticode certificate, so Windows SmartScreen may show an Unknown publisher warning. Compare your download against SHA256SUMS.txt in PowerShell (Get-FileHash) before running.',
  ],
  [
    'Which local models and chat channels are supported?',
    'Run local models via llama.cpp, Ollama, vLLM, or K2-Horizon-3.7B v2 alongside 16 masked cloud providers. Remote access supports Pairing & Access approvals across Telegram, Discord, Slack, WhatsApp, Signal, Email, Microsoft Teams, and Google Chat.',
  ],
  [
    'Can I run Indra completely offline?',
    'Yes. Pair local embeddings and a local model with cloud connectors disabled, and use Dark or Light themes with live multi-language switching (English, German, Chinese, and more).',
  ],
  [
    'How do Ask, Allow, Turbo, and Docker Sandbox protect my machine?',
    'Default-deny approvals gate risky actions on scoped project folders, and Docker Sandbox runs commands inside an isolated container without host-shell fallback. Opt-in Turbo mode bypasses prompts while keeping loop guardrails and signed audit logging active.',
  ],
  [
    'What is the open-source lineage of Indra?',
    'Indra’s integration and workbench are MIT-licensed by Origo Labs, building on Indra_lok and Nous Research’s MIT-licensed Hermes framework with notices retained.',
  ],
]
