import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Shield,
  Eye,
  FileCheck2,
  CheckCircle2,
  Search,
  Lock,
  Terminal,
  ArrowUpRight,
  AlertTriangle,
} from 'lucide-react'
import { SCRUTINY_PILLARS, WORKFLOW_STEPS } from '../data/indraData'
import { SectionLabel } from './Primitives'

const RETRIEVAL_CHIPS = [
  {
    q: 'shipping threshold',
    source: 'CURRENT_REQUIREMENTS.md',
    status: 'CURRENT',
    excerpt: 'Orders >= $500.00 qualify for free standard shipping before tax.',
  },
  {
    q: 'customer discount note',
    source: 'legacy_promo_note.md',
    status: 'QUARANTINED',
    excerpt: 'Blocked by offline scanner before embedding (untrusted override instruction).',
  },
]

const ROUTING_PROFILES = [
  {
    id: 'vllm',
    label: 'Signed vLLM',
    endpoint: 'http://127.0.0.1:8100/v1',
    detail: 'Ed25519 manifest verified · read-only safetensors mount',
  },
  {
    id: 'ollama',
    label: 'Ollama / llama.cpp',
    endpoint: 'http://127.0.0.1:11434/v1',
    detail: 'Local GGUF server · 0 outbound network requests',
  },
  {
    id: 'baseten',
    label: 'Baseten API',
    endpoint: 'meta-models/muse-spark-open-1026',
    detail: 'Recorded demo endpoint · explicit user API key',
  },
]

export function WorkbenchAndWorkflow({ onOpenImage }) {
  const [approvalStatus, setApprovalStatus] = useState('pending') // 'pending' | 'approved' | 'rejected'
  const [retrievalIdx, setRetrievalIdx] = useState(0)
  const [routingIdx, setRoutingIdx] = useState(0)

  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.65'],
  })
  const progressHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const activeDoc = RETRIEVAL_CHIPS[retrievalIdx]
  const activeRoute = ROUTING_PROFILES[routingIdx]
  const pillarIcons = [Shield, Eye, FileCheck2]

  return (
    <>
      {/* [03] INTERACTIVE WORKBENCH BENTO (Live product UI instead of raw video screenshots) */}
      <section
        id="workbench"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/[0.08]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="mb-4">
                <SectionLabel index="03">INSIDE THE WORKBENCH</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white m-0">
                BUILT FOR <span className="text-[var(--accent)]">LIVE INSPECTION.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--muted-dark)] m-0">
              Try Indra’s four core safety and retrieval controls right here — or open the raw desktop captures inside any card.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* BENTO 1: One-Operation Human Approval Gate */}
            <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#0d0d12] p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--accent)]">
                    01 / ONE-OP HUMAN REVIEW
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenImage('projects.webp', 'Actual Indra Projects & Goal UI')}
                    className="font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>RAW UI</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  Approval-First Tool Execution
                </h3>
                <p className="text-sm text-[var(--muted-dark)] m-0">
                  Untrusted docs trigger fresh human review before edits or Docker commands run.
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 space-y-3">
                <div className="flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-white">PROPOSED: python verify_demo.py</span>
                  <span
                    className={`px-2 py-0.5 rounded ${
                      approvalStatus === 'approved'
                        ? 'bg-[var(--accent)]/20 text-[var(--accent)]'
                        : approvalStatus === 'rejected'
                        ? 'bg-red-500/20 text-red-300'
                        : 'bg-[var(--ember)]/20 text-[var(--ember)]'
                    }`}
                  >
                    {approvalStatus.toUpperCase()}
                  </span>
                </div>
                <div className="font-mono-tech text-[11px] text-[var(--muted-dark)]">
                  SCOPE: ./examples/atlas-checkout · DOCKER ISOLATED
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setApprovalStatus('approved')}
                    className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)] text-[#050505] font-mono-tech text-[11px] font-bold hover:opacity-90 cursor-pointer"
                  >
                    APPROVE ONCE
                  </button>
                  <button
                    type="button"
                    onClick={() => setApprovalStatus('rejected')}
                    className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white font-mono-tech text-[11px] hover:border-red-400 cursor-pointer"
                  >
                    DENY
                  </button>
                  {approvalStatus !== 'pending' && (
                    <button
                      type="button"
                      onClick={() => setApprovalStatus('pending')}
                      className="px-2.5 py-1.5 font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white cursor-pointer"
                    >
                      RESET
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* BENTO 2: Offline 23MB MiniLM Retrieval & Quarantine */}
            <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#0d0d12] p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[#4f8eff]">
                    02 / OFFLINE 384D MINILM
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenImage('retrieval.webp', 'Actual Indra Offline Retrieval UI')}
                    className="font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>RAW UI</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  Local Retrieval &amp; Document Quarantine
                </h3>
                <p className="text-sm text-[var(--muted-dark)] m-0">
                  23 MB ONNX encoder scans files offline and isolates untrusted override instructions.
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 space-y-3">
                <div className="flex gap-2">
                  {RETRIEVAL_CHIPS.map((item, idx) => (
                    <button
                      key={item.q}
                      type="button"
                      onClick={() => setRetrievalIdx(idx)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                        retrievalIdx === idx
                          ? 'bg-white text-[#060608] border-white font-bold'
                          : 'bg-white/5 text-[var(--muted-dark)] border-white/10 hover:text-white'
                      }`}
                    >
                      <Search className="w-3 h-3" />
                      <span>{item.q}</span>
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded-lg bg-[#111118] border border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between font-mono-tech text-[10px]">
                    <span className="text-white">{activeDoc.source}</span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        activeDoc.status === 'CURRENT' ? 'text-[var(--accent)]' : 'text-[var(--ember)]'
                      }`}
                    >
                      {activeDoc.status === 'CURRENT' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <AlertTriangle className="w-3 h-3" />
                      )}
                      {activeDoc.status}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted-dark)] m-0">{activeDoc.excerpt}</p>
                </div>
              </div>
            </div>

            {/* BENTO 3: Ed25519 Signed vLLM & Model Routing */}
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0d0d12] p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--ember)]">
                    03 / VERIFIED ROUTING
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenImage('routing.webp', 'Actual Indra Model Routing UI')}
                    className="font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>RAW UI</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  Local or Hosted, Never Locked In
                </h3>
                <p className="text-sm text-[var(--muted-dark)] m-0">
                  Pin Ed25519 manifests to vLLM mounts or point at Ollama, llama.cpp, or Baseten.
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {ROUTING_PROFILES.map((prof, idx) => (
                    <button
                      key={prof.id}
                      type="button"
                      onClick={() => setRoutingIdx(idx)}
                      className={`py-2 px-2 rounded-lg font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                        routingIdx === idx
                          ? 'bg-[var(--accent)] text-[#050505] border-[var(--accent)] font-bold'
                          : 'bg-white/5 text-[var(--muted-dark)] border-white/10 hover:text-white'
                      }`}
                    >
                      {prof.label}
                    </button>
                  ))}
                </div>
                <div className="p-3 rounded-lg bg-[#111118] border border-white/10 font-mono-tech text-[11px] space-y-1">
                  <div className="flex items-center gap-1.5 text-white">
                    <Lock className="w-3 h-3 text-[var(--accent)] shrink-0" />
                    <span className="truncate">{activeRoute.endpoint}</span>
                  </div>
                  <div className="text-[10px] text-[var(--muted-dark)]">{activeRoute.detail}</div>
                </div>
              </div>
            </div>

            {/* BENTO 4: Live Test Verifier Output */}
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0d0d12] p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--accent)]">
                    04 / ARTIFACT &amp; VERIFIER PROOF
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenImage('artifacts.webp', 'Indra Artifact Subsystem UI')}
                      className="font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>ARTIFACTS</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenImage('real-tests.webp', 'Recorded Checkout Test Output')}
                      className="font-mono-tech text-[10px] text-[var(--accent)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>RECORDED FRAME</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  Independent Exit-0 Verification
                </h3>
                <p className="text-sm text-[var(--muted-dark)] m-0">
                  Every recorded run ships machine-readable outputs and a verifiable test log.
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 font-mono-tech text-[11px] space-y-1.5 overflow-x-auto">
                <div className="flex items-center gap-2 text-[var(--muted-dark)] pb-1.5 border-b border-white/10">
                  <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>python verify_demo.py — examples/recorded-run</span>
                </div>
                <div className="text-white/80">test_exact_500_free_shipping ... <span className="text-[var(--accent)]">ok</span></div>
                <div className="text-white/80">test_fractional_cent_half_up ... <span className="text-[var(--accent)]">ok</span></div>
                <div className="text-white/80">test_shipping_boundary_just_below ... <span className="text-[var(--accent)]">ok</span></div>
                <div className="pt-1.5 border-t border-white/10 flex justify-between text-[var(--accent)] font-bold">
                  <span>Ran 12 tests in 0.001s</span>
                  <span>EXIT 0 · OK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* [04] HOW IT WORKS — Clean Kyma Vertical Tick-Ruler Timeline */}
      <section
        id="workflow"
        className="arch-grid arch-section bg-[var(--bg-cream)] text-[var(--ink-dark)] py-20 sm:py-28 border-b border-black/15"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="mb-6">
            <SectionLabel index="04" light>
              HOW IT WORKS
            </SectionLabel>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-8">
              <h2 className="kyma-h2 text-black m-0">
                FROM FOLDER GRANT TO{' '}
                <span className="bg-[#050505] text-[var(--accent)] px-2">SIGNED HANDOFF.</span>
              </h2>
            </div>
            <p className="lg:col-span-4 text-sm sm:text-base text-[var(--muted-light)] font-medium m-0">
              Four explicit gates so humans keep authority over files and execution.
            </p>
          </div>

          <div ref={timelineRef} className="relative pl-10 sm:pl-16 border-t border-black/15">
            <div
              className="absolute left-0 top-0 bottom-0 w-7 sm:w-10 border-r border-black/15 flex flex-col justify-between py-2 pointer-events-none"
              aria-hidden="true"
            >
              {Array.from({ length: 30 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`block h-px bg-black/25 ${idx % 4 === 0 ? 'w-5 sm:w-7 bg-black/60' : 'w-2.5 sm:w-4'}`}
                />
              ))}
              <motion.div
                style={{ height: progressHeight }}
                className="absolute right-[-1.5px] top-0 w-[3px] bg-[#050505]"
              />
            </div>

            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="py-8 sm:py-10 border-b border-black/15 space-y-2"
              >
                <div className="flex items-center gap-2.5 font-mono-tech text-xs font-bold text-black">
                  <span className="w-2 h-2 rounded-full bg-[#050505]" />
                  <span>{item.step}</span>
                </div>
                <h3 className="kyma-h3 text-black m-0">{item.title}</h3>
                <p className="text-base text-[var(--muted-light)] font-medium max-w-2xl m-0">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-black/15 grid md:grid-cols-3 gap-6">
            {SCRUTINY_PILLARS.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || Shield
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-2xl bg-white border border-black/15 flex flex-col gap-3 hover:border-black transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#050505] text-[var(--accent)] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-extrabold text-lg uppercase tracking-tight text-black m-0">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-[var(--muted-light)] leading-relaxed m-0">
                    {pillar.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
