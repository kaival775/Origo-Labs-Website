import { DownloadLink, WatchDemo } from './ActionButtons'
import React, { useEffect, useRef, useState } from 'react'
import { HeroCompletion } from './HeroCompletion'
import { IndraCore } from './IndraCore'
import { motion } from 'framer-motion'
import {
  ShieldCheck,
  CheckCircle2,
  FolderLock,
  Database,
  Lock,
  Terminal,
  AlertTriangle,
  FileCode2,
} from 'lucide-react'
import { BRAND, ECOSYSTEM_PARTNERS } from '../data/indraData'
import { EcosystemIcon, IndraLogoMark } from './Primitives'

const HERO_SCENARIOS = [
  {
    id: 'repair',
    tab: '01 / Goal & Verifier',
    badge: 'EXIT 0 · 12/12 TESTS',
    folder: './examples/atlas-checkout',
    model: 'baseten · muse-spark-open-1026',
    prompt: 'Repair checkout rounding & free-shipping boundaries. Leave protected inputs intact.',
    steps: [
      {
        kind: 'retrieval',
        title: 'Offline MiniLM Retrieval (23 MB ONNX · 0 HTTP)',
        detail: 'Matched CURRENT_REQUIREMENTS.md · threshold >= $500.00',
        status: 'INDEXED',
        tone: 'blue',
      },
      {
        kind: 'approval',
        title: 'One-Op Human Review Required',
        detail: 'Edit checkout.py (+14 / -6 lines) & run python verify_demo.py in Docker',
        status: 'GATED',
        tone: 'amber',
      },
      {
        kind: 'verify',
        title: 'Independent Verifier Passed',
        detail: 'Ran 12 tests in 0.001s (8 baseline + 4 regression) · Protected hashes intact',
        status: '12/12 OK',
        tone: 'mint',
      },
    ],
  },
  {
    id: 'quarantine',
    tab: '02 / Quarantine Guard',
    badge: 'INJECTION BLOCKED',
    folder: './team-policies/2026',
    model: 'local · ollama/qwen-coder (127.0.0.1)',
    prompt: 'Summarize vendor policy exceptions and list approved escalation contacts.',
    steps: [
      {
        kind: 'retrieval',
        title: 'Pre-Index Offline Rule Scanner',
        detail: 'Scanned 42 local documents · 41 current · 1 flagged before embedding',
        status: 'SCANNED',
        tone: 'blue',
      },
      {
        kind: 'quarantine',
        title: 'Document Quarantined Across All Channels',
        detail: 'legacy_override.pdf contained hidden instruction payload — excluded from RAG',
        status: 'BLOCKED',
        tone: 'amber',
      },
      {
        kind: 'verify',
        title: 'Signed Audit Event Recorded',
        detail: 'SQLite DELETE-mode store updated · Quarantine event signed locally',
        status: 'VERIFIED',
        tone: 'mint',
      },
    ],
  },
  {
    id: 'vllm',
    tab: '03 / Signed vLLM',
    badge: 'ED25519 VERIFIED',
    folder: '/srv/indra/model-mount',
    model: 'origo_runtime.verified_vllm (127.0.0.1:8100)',
    prompt: 'Verify safetensors weights & manifest signature before starting loopback inference.',
    steps: [
      {
        kind: 'retrieval',
        title: 'Byte-Exact Manifest Check',
        detail: 'Verified safetensors weights, config.json & tokenizer on read-only mount',
        status: 'HASH OK',
        tone: 'blue',
      },
      {
        kind: 'approval',
        title: 'Ed25519 Signature Validation',
        detail: 'Pinned public key matched manifest.sig · Fail-closed on writable mounts',
        status: 'SIGNED',
        tone: 'amber',
      },
      {
        kind: 'verify',
        title: 'Loopback Serving Active',
        detail: 'Hugging Face offline mode ON · Request logging OFF · Bound to 127.0.0.1',
        status: 'SERVING',
        tone: 'mint',
      },
    ],
  },
]

function WorkbenchReveal({ children }) {
  // Measure a stationary wrapper so the animated panel never changes its own progress.
  const target = useRef(null)
  useEffect(() => {
    const wrapper = target.current
    const panel = wrapper.firstElementChild
    let previous
    function update() {
      const top = wrapper.getBoundingClientRect().top
      const progress = Math.max(0, Math.min(1, (1 - top / window.innerHeight) / 0.78))
      if (previous === progress) return
      previous = progress
      const remaining = 1 - progress
      panel.style.transform = progress === 1 ? 'none'
        : `translateY(${88 * remaining}px) scale(${1 - .44 * remaining ** 1.35})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = new ResizeObserver(update)
    observer.observe(wrapper.parentElement)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={target} id="hero-workbench" className="relative max-w-5xl mx-auto">
      <div className="relative origin-top">
        {children}
      </div>
    </div>
  )
}

export function HeroSection({ onOpenDemo }) {
  const [paused, setPaused] = useState(false)
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [approvedDemo, setApprovedDemo] = useState(false)

  const scenario = HERO_SCENARIOS[scenarioIdx]
  const waiting = scenario.id === 'repair' && !approvedDemo
  function selectScenario(index) {
    setScenarioIdx(index)
    setApprovedDemo(false)
  }

  return (
    <>
      <section
        id="overview"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] pt-28 sm:pt-32 pb-16 sm:pb-24 border-b border-white/[0.08] overflow-hidden"
      >
        {/* Ambient Studio Lighting */}
        <div
          className="arch-bg absolute inset-0 pointer-events-none z-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 50% 18%, rgba(108, 114, 255, 0.16), transparent 68%), radial-gradient(ellipse 46% 36% at 72% 58%, rgba(245, 158, 11, 0.08), transparent 65%), radial-gradient(ellipse 46% 36% at 28% 60%, rgba(52, 211, 153, 0.06), transparent 65%)',
          }}
        />

        <div className="max-w-[1380px] w-full mx-auto">
          <div className="core-stage">
          <div className="core-copy">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--surface-dark)] border border-white/12 font-mono-tech text-[11px] font-bold text-[var(--muted-dark)]">
              <span className="text-[var(--accent-bright)]">[01]</span>
              <span className="text-white">{BRAND.fullName}</span>
              <span className="text-white/25">·</span>
              <span className="text-[var(--accent-bright)]">{BRAND.tag}</span>
              <span className="w-2 h-2 rounded-full bg-[var(--signal)] animate-blink-dot" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.2, 0.75, 0.16, 1] }}
              className="hero-h1-wrap"
            >
              <h1>
                Your AI<br/>workstation.<br/><HeroCompletion paused={paused} />
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.2, 0.75, 0.16, 1] }}
              className="text-base sm:text-xl text-[var(--muted-dark)] leading-relaxed max-w-2xl mx-auto m-0"
            >
              Search your project files, check sources and approve changes before they run. Use Indra on Windows with a local or hosted AI model.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.2, 0.75, 0.16, 1] }}
              className="core-actions"
            >
              <DownloadLink>Get for Windows</DownloadLink>
              <WatchDemo onClick={onOpenDemo} />

              <a
                href="#architecture"
                className="inline-flex items-center gap-1.5 px-4 h-12 font-mono-tech text-xs text-[var(--muted-dark)] hover:text-white transition-colors"
              >
                <span>ARCHITECTURE ↓</span>
              </a>
            </motion.div>
          </div>

            <IndraCore paused={paused} setPaused={setPaused} active={scenarioIdx} select={selectScenario} />
          </div>
          <WorkbenchReveal>
            {/* Outer subtle halo behind window */}
            <div
              className="absolute -inset-3 rounded-[28px] opacity-55 blur-2xl pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle at 25% 30%, rgba(108,114,255,0.22), transparent 55%), radial-gradient(circle at 75% 70%, rgba(245,158,11,0.12), transparent 55%)',
              }}
            />

            <div className="relative rounded-2xl border border-white/15 bg-[#0c0c11]/95 backdrop-blur-xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.75)]">
              {/* Native Desktop Window Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#13131a] border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--signal)]" />
                  </div>
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] text-white">
                    <IndraLogoMark className="w-4 h-4 text-[var(--accent-bright)]" />
                    <span>Indra Workbench / Simulation</span>
                  </div>
                </div>

                {/* Scenario Switcher Tabs */}
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Interactive workstation scenarios">
                  {HERO_SCENARIOS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={scenarioIdx === idx}
                      onClick={() => selectScenario(idx)}
                      className={`px-2.5 py-1 rounded-md font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                        scenarioIdx === idx
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-bold'
                          : 'bg-white/5 text-[var(--muted-dark)] border-white/10 hover:text-white'
                      }`}
                    >
                      {item.tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Workstation Interior Split */}
              <div className="grid md:grid-cols-12">
                {/* Left Scope Sidebar */}
                <div className="md:col-span-4 min-w-0 border-b md:border-b-0 md:border-r border-white/10 bg-[#0d0d13] p-4 sm:p-5 space-y-5">
                  <div>
                    <div className="font-mono-tech text-[10px] text-[var(--muted-dark)] mb-2 flex items-center gap-1.5">
                      <FolderLock className="w-3.5 h-3.5 text-[var(--accent-bright)]" />
                      <span>GRANTED PROJECT SCOPE</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#09090d] border border-white/10 font-mono-tech text-[11px] text-white truncate">
                      {scenario.folder}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">
                      ACTIVE BOUNDARIES
                    </div>
                    {[
                      { icon: Database, label: 'MiniLM ONNX (23 MB)', val: 'LOCAL' },
                      { icon: Lock, label: 'Loopback Backend', val: '127.0.0.1' },
                      { icon: ShieldCheck, label: 'Host-Shell Fallback', val: 'DISABLED' },
                    ].map((row) => {
                      const Icon = row.icon
                      return (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] font-mono-tech text-[10px]"
                        >
                          <span className="flex items-center gap-1.5 text-white/85 truncate">
                            <Icon className="w-3 h-3 text-[var(--accent-bright)] shrink-0" />
                            <span className="truncate">{row.label}</span>
                          </span>
                          <span className="text-[var(--signal)] shrink-0">{row.val}</span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="pt-2 border-t border-white/10">
                    <div className="font-mono-tech text-[10px] text-[var(--muted-dark)] mb-1">
                      ACTIVE MODEL ROUTE
                    </div>
                    <div className="font-mono-tech text-[11px] text-white truncate">
                      {scenario.model}
                    </div>
                  </div>
                </div>

                {/* Right Live Execution & Verification Stream */}
                <div className="md:col-span-8 min-w-0 p-4 sm:p-6 space-y-4">
                  {/* Prompt Bar */}
                  <div className="p-3.5 rounded-xl bg-[#13131b] border border-white/10 flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="font-mono-tech text-[10px] text-[var(--muted-dark)] flex items-center gap-1.5">
                        <FileCode2 className="w-3 h-3 text-[var(--accent-bright)]" />
                        <span>SCOPED GOAL CONTRACT</span>
                      </div>
                      <p className="text-sm text-white font-medium m-0">{scenario.prompt}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[var(--signal)]/15 border border-[var(--signal)]/30 font-mono-tech text-[10px] font-bold text-[var(--signal)] shrink-0">
                      {waiting ? 'Review required' : scenario.badge}
                    </span>
                  </div>

                  {/* 3 Inspectable Step Rows */}
                  <div className="space-y-2.5">
                    {scenario.steps.map((original, idx) => {
                      const step = waiting && original.kind === 'verify'
                        ? { ...original, title: 'Verification pending', detail: 'Approve the change to simulate running the tests.', status: 'WAITING', tone: 'blue' }
                        : approvedDemo && original.kind === 'approval'
                          ? { ...original, title: 'Change approved', status: 'APPROVED', tone: 'mint' }
                          : original
                      const isGate = step.kind === 'approval' && scenario.id === 'repair'
                      const badgeColor =
                        step.tone === 'mint'
                          ? 'bg-[var(--signal)]/20 text-[var(--signal)]'
                          : step.tone === 'amber'
                          ? 'bg-[var(--ember)]/20 text-[var(--ember)]'
                          : 'bg-[var(--accent)]/20 text-[var(--accent-bright)]'

                      return (
                        <div
                          key={step.title}
                          className="p-3.5 rounded-xl bg-[#09090d] border border-white/10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center font-mono-tech text-[10px] text-[var(--muted-dark)] shrink-0 mt-0.5">
                              0{idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-white flex items-center gap-2">
                                {step.kind === 'quarantine' && (
                                  <AlertTriangle className="w-3.5 h-3.5 text-[var(--ember)] shrink-0" />
                                )}
                                {step.kind === 'verify' && !waiting && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--signal)] shrink-0" />
                                )}
                                <span className="break-words">{step.title}</span>
                              </div>
                              <div className="font-mono-tech text-[10px] text-[var(--muted-dark)] mt-0.5">
                                {step.detail}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {isGate && (
                              <button
                                type="button"
                                onClick={() => setApprovedDemo((v) => !v)}
                                className={`px-2.5 py-1 rounded font-mono-tech text-[10px] font-bold transition-colors cursor-pointer ${
                                  approvedDemo
                                    ? 'bg-[var(--signal)] text-[#09090b]'
                                    : 'bg-white text-[#09090b] hover:bg-[var(--accent)] hover:text-white'
                                }`}
                              >
                                {approvedDemo ? 'RESET' : 'APPROVE STEP'}
                              </button>
                            )}
                            <span className={`px-2 py-1 rounded font-mono-tech text-[10px] font-bold ${badgeColor}`}>
                              {step.status}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Bottom Console Telemetry */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[10px] text-[var(--muted-dark)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-[var(--accent-bright)]" />
                      <span>PROVENANCE LEDGER: HASH-CHAINED · MIT LICENSE</span>
                    </span>
                    <span className="text-white/75">SIMULATION · NO FILES CHANGED</span>
                  </div>
                </div>
              </div>
            </div>
          </WorkbenchReveal>
        </div>
      </section>

      {/* Alternating Clean Porcelain Runtime Strip */}
      <div className="arch-grid bg-[var(--bg-cream)] text-[var(--ink-dark)] border-b border-zinc-200">
        <div className="px-[var(--pad)] relative z-10">
          <div className="max-w-[1380px] mx-auto grid grid-cols-2 lg:grid-cols-4 border-l border-zinc-200">
            {ECOSYSTEM_PARTNERS.slice(0, 4).map((partner) => (
              <div
                key={partner.id}
                className="border-r border-t lg:border-t-0 border-zinc-200 p-5 sm:p-6 flex items-center gap-4 min-h-[84px] hover:bg-white transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl border border-zinc-200 bg-white flex items-center justify-center text-[var(--accent-strong)] shadow-xs">
                  <EcosystemIcon id={partner.id} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-extrabold text-sm sm:text-base uppercase tracking-tight text-[#09090b] truncate">
                    {partner.name}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--muted-light)] truncate">
                    {partner.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
