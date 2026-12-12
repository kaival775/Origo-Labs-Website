import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { BRAND, ECOSYSTEM_PARTNERS } from '../data/indraData'
import { EcosystemIcon, IndraLogoMark } from './Primitives'

const ORB_NODES = [
  { id: 'windows', label: 'Folder Grant', detail: 'Isolated native Windows folder picker', path: 'M 40 36 C 40 105, 165 95, 198 148' },
  { id: 'minilm', label: 'MiniLM 23MB', detail: '384-dim offline semantic embeddings', path: 'M 104 36 C 104 95, 178 95, 199 148' },
  { id: 'docker', label: 'Docker Gate', detail: 'Scoped container, zero host fallback', path: 'M 168 36 C 168 92, 192 108, 200 148' },
  { id: 'ollama', label: 'Ollama / llama', detail: 'Local loopback inference endpoints', path: 'M 232 36 C 232 92, 208 108, 200 148' },
  { id: 'vllm', label: 'vLLM Ed25519', detail: 'Cryptographically signed weights', path: 'M 296 36 C 296 95, 222 95, 201 148' },
  { id: 'baseten', label: 'Hosted API', detail: 'Explicit credentials, scoped context', path: 'M 360 36 C 360 105, 235 95, 202 148' },
]

const CORE_MODES = [
  {
    id: 'local',
    label: '100% Local Offline',
    nodes: ['windows', 'minilm', 'docker', 'ollama'],
    status: '0 BYTES EGRESS · MINILM + LOCAL /V1',
  },
  {
    id: 'vllm',
    label: 'Signed vLLM',
    nodes: ['windows', 'minilm', 'vllm'],
    status: 'ED25519 MANIFEST VERIFIED · READ-ONLY MOUNT',
  },
  {
    id: 'hosted',
    label: 'Hosted Endpoint',
    nodes: ['windows', 'minilm', 'docker', 'baseten'],
    status: 'SCOPED EXCERPTS · ONE-OP HUMAN REVIEW',
  },
]

export function HeroSection({ onOpenDemo }) {
  const [activeMode, setActiveMode] = useState('local')
  const [hoveredNode, setHoveredNode] = useState(null)

  const currentMode = CORE_MODES.find((m) => m.id === activeMode) || CORE_MODES[0]
  const activeDetailNode = ORB_NODES.find((n) => n.id === hoveredNode)

  return (
    <>
      <section
        id="overview"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] pt-28 sm:pt-32 pb-16 sm:pb-24 border-b border-white/[0.08] overflow-hidden"
      >
        {/* Subtle studio atmospheric backdrop matching reference orb light */}
        <div
          className="arch-bg absolute inset-0 pointer-events-none z-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 74% 48%, rgba(79, 142, 255, 0.12), transparent 45%), radial-gradient(circle at 82% 58%, rgba(240, 168, 104, 0.1), transparent 40%)',
          }}
        />

        <div className="max-w-[1380px] w-full mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Crisp Editorial Copy & Actions */}
          <div className="lg:col-span-7 min-w-0 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--surface-dark)] border border-white/15 font-mono-tech text-[11px] text-[var(--muted-dark)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-blink-dot" />
              <span className="text-white">{BRAND.fullName}</span>
              <span className="text-white/25">·</span>
              <span>{BRAND.tag}</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.2, 0.75, 0.16, 1] }}
              className="hero-h1-wrap"
            >
              <h1>
                THE LOCAL HARNESS FOR{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7cf4ca] via-[#a3c7ff] to-[#f0a868]">
                  VERIFIABLE
                </span>{' '}
                AI WORK.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.2, 0.75, 0.16, 1] }}
              className="text-base sm:text-xl text-[var(--muted-dark)] leading-relaxed max-w-xl m-0"
            >
              Grant a narrow Windows project folder, index docs locally with 23 MB MiniLM, and inspect every tool approval, test log, and signed audit record before anything ships.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.2, 0.75, 0.16, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#workbench"
                className="inline-flex items-center gap-2.5 px-6 h-12 rounded-full bg-white text-[#060608] font-mono-tech text-xs font-bold hover:bg-[var(--accent)] transition-colors"
              >
                <span>EXPLORE LIVE WORKBENCH</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2.5 px-5 h-12 rounded-full bg-[var(--surface-dark)] text-white border border-white/15 font-mono-tech text-xs font-bold hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[var(--accent)]" />
                <span>WATCH 3-MIN REAL DEMO</span>
              </button>
            </motion.div>

            {/* Interactive Core Mode Switcher */}
            <div className="pt-4 border-t border-white/[0.08] space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech text-[10px] text-[var(--muted-dark)] mr-1">
                  POSTURE:
                </span>
                {CORE_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMode(m.id)}
                    aria-pressed={activeMode === m.id}
                    className={`px-3 py-1.5 rounded-full font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                      activeMode === m.id
                        ? 'bg-white/15 text-white border-[var(--accent)]'
                        : 'bg-transparent text-[var(--muted-dark)] border-white/10 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 font-mono-tech text-[11px] text-[var(--muted-dark)]">
                <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{currentMode.status}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/80">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4f8eff]" />
                  <span>310 TESTS PASSING</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Luminous 3D Core Orb & Neural Conduits (Reference Image 2) */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative rounded-3xl border border-white/10 bg-[#08080b] p-4 sm:p-6 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
              {/* Soft dual ambient halo behind the orb */}
              <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle at 42% 58%, rgba(79,142,255,0.22), transparent 52%), radial-gradient(circle at 64% 62%, rgba(240,168,104,0.22), transparent 48%)',
                }}
              />

              {/* Top 6 interactive input/model squircles */}
              <div className="relative z-10 grid grid-cols-6 gap-1.5 sm:gap-2 mb-2 min-w-0">
                {ORB_NODES.map((node) => {
                  const isHighlighted =
                    hoveredNode === node.id || currentMode.nodes.includes(node.id)
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      onFocus={() => setHoveredNode(node.id)}
                      onBlur={() => setHoveredNode(null)}
                      aria-label={`${node.label}: ${node.detail}`}
                      className={`w-full min-w-0 aspect-square rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
                        isHighlighted
                          ? 'bg-white text-[#060608] border-white shadow-[0_0_24px_rgba(79,142,255,0.45)] scale-105'
                          : 'bg-[#14141a] text-white/60 border-white/15 hover:text-white hover:border-white/35'
                      }`}
                    >
                      <EcosystemIcon id={node.id} className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  )
                })}
              </div>

              {/* Curved Neural Conduit SVG flowing into the Luminous Core Orb */}
              <div className="relative z-10 flex flex-col items-center min-w-0">
                <svg
                  viewBox="0 0 400 325"
                  className="w-full h-auto overflow-hidden"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="indraOrbGrad" cx="38%" cy="35%" r="68%">
                      <stop offset="0%" stopColor="#6ea8ff" />
                      <stop offset="42%" stopColor="#35588c" />
                      <stop offset="76%" stopColor="#c98448" />
                      <stop offset="100%" stopColor="#1b1412" />
                    </radialGradient>
                    <filter id="orbBlurGlow" x="-35%" y="-35%" width="170%" height="170%">
                      <feGaussianBlur stdDeviation="14" />
                    </filter>
                    <linearGradient id="beamActiveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#7cf4ca" />
                      <stop offset="55%" stopColor="#4f8eff" />
                      <stop offset="100%" stopColor="#ffffff" />
                    </linearGradient>
                  </defs>

                  {/* Base fiber paths + animated travelling pulse beams */}
                  {ORB_NODES.map((node, idx) => {
                    const isActive =
                      hoveredNode === node.id || currentMode.nodes.includes(node.id)
                    return (
                      <g key={node.id}>
                        <path
                          d={node.path}
                          fill="none"
                          stroke={isActive ? 'rgba(130, 175, 255, 0.45)' : 'rgba(255, 255, 255, 0.1)'}
                          strokeWidth={isActive ? 1.5 : 1}
                        />
                        {isActive && (
                          <path
                            d={node.path}
                            fill="none"
                            stroke="url(#beamActiveGrad)"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            className="beam-pulse"
                            style={{ animationDelay: `${idx * 0.45}s` }}
                          />
                        )}
                      </g>
                    )
                  })}

                  {/* Outer atmospheric glow behind orb */}
                  <circle
                    cx="200"
                    cy="218"
                    r="82"
                    fill="url(#indraOrbGrad)"
                    opacity="0.55"
                    filter="url(#orbBlurGlow)"
                  />

                  {/* Frosted 3D Core Sphere */}
                  <g className="orb-sphere" style={{ transformOrigin: '200px 218px' }}>
                    <circle
                      cx="200"
                      cy="218"
                      r="74"
                      fill="url(#indraOrbGrad)"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1"
                    />
                    <ellipse
                      cx="178"
                      cy="192"
                      rx="30"
                      ry="18"
                      fill="rgba(255,255,255,0.16)"
                      transform="rotate(-24 178 192)"
                    />
                    {/* Crisp Indra emblem watermark inside the core */}
                    <g opacity="0.52" stroke="#ffffff" transform="translate(182 200) scale(0.75)">
                      <circle cx="24" cy="24" r="21" fill="none" strokeWidth="1.6" />
                      <path d="M24 5 40 32H8L24 5Zm0 38L8 16h32L24 43Z" fill="none" strokeWidth="1.5" />
                    </g>
                  </g>

                  {/* Bottom vertical verification output conduit */}
                  <line
                    x1="200"
                    y1="292"
                    x2="200"
                    y2="325"
                    stroke="rgba(124, 244, 202, 0.55)"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Live status chip below bottom conduit */}
                <div className="w-full mt-1 px-4 py-3 rounded-xl bg-[#111116] border border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <IndraLogoMark className="w-5 h-5 text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[11px] font-bold text-white truncate">
                        {activeDetailNode ? activeDetailNode.label : 'INDRA CORE HARNESS'}
                      </div>
                      <div className="text-[11px] text-[var(--muted-dark)] truncate">
                        {activeDetailNode
                          ? activeDetailNode.detail
                          : 'Hover any input node above to inspect boundary'}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] px-2 py-1 rounded bg-[var(--accent)]/15 text-[var(--accent)] shrink-0">
                    127.0.0.1
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Cream Ecosystem Strip */}
      <div className="arch-grid bg-[var(--bg-cream)] text-[var(--ink-dark)] border-b border-black/15">
        <div className="px-[var(--pad)] relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-black/15">
            {ECOSYSTEM_PARTNERS.slice(0, 4).map((partner) => (
              <div
                key={partner.id}
                className="border-r border-t lg:border-t-0 border-black/15 p-5 sm:p-6 flex items-center gap-4 min-h-[86px] bg-[var(--bg-cream)] hover:bg-black/[0.03] transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-lg border border-black/15 bg-white flex items-center justify-center text-[var(--ink-dark)]">
                  <EcosystemIcon id={partner.id} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-extrabold text-sm sm:text-base uppercase tracking-tight truncate">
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
