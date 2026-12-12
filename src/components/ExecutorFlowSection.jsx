import React, { useEffect, useRef, useState } from 'react'
import { FolderLock, Database, Container, ShieldCheck, MessageSquare, Cpu, CheckCircle2, FileOutput, Lock } from 'lucide-react'
import { EcosystemIcon, IndraLogoMark, SectionLabel } from './Primitives'

const INPUT_NODES = [
  {
    id: 'folder',
    label: 'Project Folder',
    sub: 'Scoped path grant',
    rule: 'Native Electron folder bridge · never full drive or credentials',
    Icon: FolderLock,
    color: 'text-[#34d399]',
    fallbackY: 80,
  },
  {
    id: 'minilm',
    label: 'Local Knowledge',
    sub: '23 MB MiniLM ONNX',
    rule: '384-dim offline embeddings + pre-index quarantine scanner',
    Icon: Database,
    color: 'text-[#818cf8]',
    fallbackY: 140,
  },
  {
    id: 'docker',
    label: 'Docker Sandbox',
    sub: 'Isolated execution',
    rule: 'Zero silent fallback to unrestricted host shells',
    Icon: Container,
    color: 'text-[#60a5fa]',
    fallbackY: 200,
  },
  {
    id: 'audit',
    label: 'Audit Ledger',
    sub: 'SQLite hash chain',
    rule: 'DELETE-mode SQLite safety + signed desktop event records',
    Icon: ShieldCheck,
    color: 'text-[#f59e0b]',
    fallbackY: 260,
  },
  {
    id: 'phone',
    label: 'Phone Bridge',
    sub: 'Telegram / WhatsApp',
    rule: 'Optional allowlisted self-chat & authenticated Tailscale view',
    Icon: MessageSquare,
    color: 'text-[#c084fc]',
    fallbackY: 320,
  },
]

const OUTPUT_NODES = [
  {
    id: 'ollama',
    label: 'Ollama / llama.cpp',
    sub: 'Local /v1 servers',
    rule: 'Run open weights locally on 127.0.0.1 with zero prompt egress',
    eco: 'ollama',
    fallbackY: 80,
  },
  {
    id: 'vllm',
    label: 'Signed vLLM',
    sub: 'Ed25519 verified',
    rule: 'Refuses startup if safetensors weights or manifest fail verification',
    eco: 'vllm',
    fallbackY: 140,
  },
  {
    id: 'baseten',
    label: 'Baseten / Hosted',
    sub: 'Muse Spark Open',
    rule: 'Explicit API keys stored locally; auxiliary vision roles isolated',
    eco: 'baseten',
    fallbackY: 200,
  },
  {
    id: 'artifacts',
    label: 'Artifact Preview',
    sub: 'DOCX / PPTX / Code',
    rule: 'Inspect deliverables inside Indra before sharing with teammates',
    Icon: FileOutput,
    fallbackY: 260,
  },
  {
    id: 'verifier',
    label: 'Test Verifier',
    sub: 'Exit-0 goal gate',
    rule: 'Requires independent verifier pass without altering protected inputs',
    Icon: CheckCircle2,
    fallbackY: 320,
  },
]

function buildSmoothCurve(x1, y1, x2, y2) {
  const dx = Math.abs(x2 - x1) * 0.52
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

export function ExecutorFlowSection() {
  const [selectedId, setSelectedId] = useState('folder')
  const stageRef = useRef(null)
  const hubRef = useRef(null)
  const leftIconRefs = useRef({})
  const rightIconRefs = useRef({})

  const [geometry, setGeometry] = useState(() => ({
    width: 1000,
    height: 400,
    leftPaths: INPUT_NODES.map((n) => ({
      id: n.id,
      d: buildSmoothCurve(250, n.fallbackY, 412, 200),
    })),
    rightPaths: OUTPUT_NODES.map((n) => ({
      id: n.id,
      d: buildSmoothCurve(588, 200, 750, n.fallbackY),
    })),
  }))

  useEffect(() => {
    const stageEl = stageRef.current
    const hubEl = hubRef.current
    if (!stageEl || !hubEl) return

    const measure = () => {
      const stageRect = stageEl.getBoundingClientRect()
      const hubRect = hubEl.getBoundingClientRect()
      if (stageRect.width < 10 || stageRect.height < 10) return

      const hubLeftX = hubRect.left - stageRect.left
      const hubRightX = hubRect.right - stageRect.left
      const hubCenterY = hubRect.top - stageRect.top + hubRect.height / 2

      const leftPaths = INPUT_NODES.map((node) => {
        const iconEl = leftIconRefs.current[node.id]
        if (!iconEl) {
          return { id: node.id, d: buildSmoothCurve(250, node.fallbackY, hubLeftX, hubCenterY) }
        }
        const r = iconEl.getBoundingClientRect()
        const startX = r.right - stageRect.left
        const startY = r.top - stageRect.top + r.height / 2
        return { id: node.id, d: buildSmoothCurve(startX, startY, hubLeftX, hubCenterY) }
      })

      const rightPaths = OUTPUT_NODES.map((node) => {
        const iconEl = rightIconRefs.current[node.id]
        if (!iconEl) {
          return { id: node.id, d: buildSmoothCurve(hubRightX, hubCenterY, 750, node.fallbackY) }
        }
        const r = iconEl.getBoundingClientRect()
        const endX = r.left - stageRect.left
        const endY = r.top - stageRect.top + r.height / 2
        return { id: node.id, d: buildSmoothCurve(hubRightX, hubCenterY, endX, endY) }
      })

      setGeometry({
        width: stageRect.width,
        height: stageRect.height,
        leftPaths,
        rightPaths,
      })
    }

    measure()
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    if (observer) observer.observe(stageEl)
    window.addEventListener('resize', measure)
    return () => {
      if (observer) observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const selectedNode =
    [...INPUT_NODES, ...OUTPUT_NODES].find((n) => n.id === selectedId) || INPUT_NODES[0]

  return (
    <section
      id="architecture"
      className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/[0.08]"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="mb-4">
              <SectionLabel index="02">THE ARCHITECTURE</SectionLabel>
            </div>
            <h2 className="kyma-h2 text-white m-0">
              ONE HARNESS BETWEEN{' '}
              <span className="text-[var(--accent-bright)]">YOUR FILES</span> AND{' '}
              <span className="text-white/60">ANY MODEL.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[var(--muted-dark)] m-0">
            Click any input guard or model target to trace how Indra enforces approvals, local retrieval, and exit-0 verification.
          </p>
        </div>

        {/* Interactive Hub-and-Spoke "Executor" Flow Canvas */}
        <div className="harness-card studio-card p-5 sm:p-8 lg:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
          {/* Desktop 3-Column Bezier Flow Stage */}
          <div ref={stageRef} className="hidden lg:grid grid-cols-12 items-center relative min-h-[380px]">
            {/* Pixel-exact SVG Bezier Curves anchored to measured DOM icon & hub centers */}
            <svg
              viewBox={`0 0 ${geometry.width} ${geometry.height}`}
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {geometry.leftPaths.map((p, idx) => {
                const isSelected = selectedId === p.id
                return (
                  <g key={p.id} className="harness-inputs" style={{ "--branch": (Math.abs(idx - 2) * 90) + "ms" }}>
                    <path pathLength="1" d={p.d}
                      fill="none"
                      stroke={isSelected ? '#9aa0ff' : 'rgba(255,255,255,0.12)'}
                      strokeWidth={isSelected ? 2 : 1.1}
                    />
                    <path
                      d={p.d}
                      fill="none"
                      stroke={isSelected ? '#9aa0ff' : '#6c72ff'}
                      strokeOpacity={isSelected ? 1 : 0.45}
                      strokeWidth={isSelected ? 2.4 : 1.4}
                      className="beam-pulse-slow"
                      style={{ '--pulse-delay': `${idx * 0.55}s` }}
                    />
                  </g>
                )
              })}

              {geometry.rightPaths.map((p, idx) => {
                const isSelected = selectedId === p.id
                return (
                  <g key={p.id} className="harness-outputs" style={{ "--branch": (Math.abs(idx - 2) * 90 + 90) + "ms" }}>
                    <path pathLength="1" d={p.d}
                      fill="none"
                      stroke={isSelected ? '#34d399' : 'rgba(255,255,255,0.12)'}
                      strokeWidth={isSelected ? 2 : 1.1}
                    />
                    <path
                      d={p.d}
                      fill="none"
                      stroke={isSelected ? '#34d399' : '#f59e0b'}
                      strokeOpacity={isSelected ? 1 : 0.4}
                      strokeWidth={isSelected ? 2.4 : 1.4}
                      className="beam-pulse-slow"
                      style={{ '--pulse-delay': `${idx * 0.55 + 0.35}s` }}
                    />
                  </g>
                )
              })}
            </svg>

            {/* Left Column: 5 Context & Safety Inputs */}
            <div className="col-span-3 space-y-4 relative z-10">
              {INPUT_NODES.map((node) => {
                const Icon = node.Icon
                const active = selectedId === node.id
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    className={`w-full flex items-center justify-end gap-3 text-right group cursor-pointer transition-opacity ${
                      active ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div>
                      <div className={`text-sm font-semibold ${active ? 'text-white' : 'text-white/80'}`}>
                        {node.label}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">
                        {node.sub}
                      </div>
                    </div>
                    <div
                      ref={(el) => {
                        leftIconRefs.current[node.id] = el
                      }}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 transition-all ${
                        active
                          ? 'bg-[#1a1a24] border-[var(--accent)] shadow-[0_0_24px_rgba(124,244,202,0.25)]'
                          : 'bg-[#121218] border-white/10 group-hover:border-white/30'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${node.color}`} />
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Center Node: INDRA HARNESS Core Squircle */}
            <div className="harness-core col-span-6 flex justify-center relative z-10">
              <div
                ref={hubRef}
                className="w-44 h-44 rounded-3xl bg-[#121218] border border-white/20 shadow-[0_0_60px_rgba(108,114,255,0.22)] flex flex-col items-center justify-center p-5 text-center relative"
              >
                <div className="w-14 h-14 rounded-2xl bg-white text-[#09090b] flex items-center justify-center mb-3 shadow-lg">
                  <IndraLogoMark className="w-8 h-8" />
                </div>
                <div className="font-display font-extrabold text-base tracking-tight text-white">
                  Indra Harness
                </div>
                <div className="font-mono-tech text-[9px] text-[var(--signal)] mt-1 flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" />
                  <span>APPROVAL-FIRST</span>
                </div>
              </div>
            </div>

            {/* Right Column: 5 Models & Verified Outputs */}
            <div className="col-span-3 space-y-4 relative z-10">
              {OUTPUT_NODES.map((node) => {
                const Icon = node.Icon
                const active = selectedId === node.id
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    className={`w-full flex items-center gap-3 text-left group cursor-pointer transition-opacity ${
                      active ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div
                      ref={(el) => {
                        rightIconRefs.current[node.id] = el
                      }}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 transition-all ${
                        active
                          ? 'bg-[#1a1a24] border-[var(--accent-bright)] shadow-[0_0_24px_rgba(108,114,255,0.28)]'
                          : 'bg-[#121218] border-white/10 group-hover:border-white/30'
                      }`}
                    >
                      {node.eco ? (
                        <EcosystemIcon id={node.eco} className="w-5 h-5 text-white" />
                      ) : (
                        <Icon className="w-5 h-5 text-[var(--signal)]" />
                      )}
                    </div>
                    <div>
                      <div className={`text-sm font-semibold ${active ? 'text-white' : 'text-white/80'}`}>
                        {node.label}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">
                        {node.sub}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Mobile Compact Flow Stack */}
          <div className="harness-mobile lg:hidden space-y-5">
            <div className="p-4 rounded-2xl bg-[#121218] border border-white/15 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white text-[#09090b] flex items-center justify-center shrink-0">
                <IndraLogoMark className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-sm text-white">Indra Harness Core</div>
                <div className="font-mono-tech text-[10px] text-[var(--signal)]">APPROVAL-FIRST · LOOPBACK 127.0.0.1</div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {[...INPUT_NODES, ...OUTPUT_NODES].map((node, index) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  style={{ "--branch": index * 60 + "ms" }}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedId === node.id
                      ? 'bg-[#181822] border-[var(--accent-bright)] text-white'
                      : 'bg-[#111116] border-white/10 text-white/80'
                  }`}
                >
                  <div className="font-display font-bold text-sm">{node.label}</div>
                  <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">{node.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Selected Node Boundary Readout */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Cpu className="w-4 h-4 text-[var(--accent-bright)] shrink-0" />
              <span className="font-mono-tech text-xs text-white font-bold">
                {selectedNode.label}:
              </span>
              <span className="text-sm text-[var(--muted-dark)]">{selectedNode.rule}</span>
            </div>
            <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[var(--signal)]">
              NO HOST-SHELL FALLBACK
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
