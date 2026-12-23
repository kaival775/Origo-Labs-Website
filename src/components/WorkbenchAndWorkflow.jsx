import { ContinuityPanel } from './ContinuityPanel'
import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  CheckCircle2,
  Search,
  Lock,
  Terminal,
  ArrowUpRight,
  AlertTriangle,
} from 'lucide-react'
import { WORKFLOW_STEPS } from '../data/indraData'
import { SectionLabel } from './Primitives'

const RETRIEVAL_CHIPS = [
  {
    q: 'Project search',
    source: 'Approved files',
    status: 'CURRENT',
    excerpt: 'RAG finds relevant passages and includes the source so you can check the answer.',
  },
  {
    q: 'Quarantine',
    source: 'Flagged files',
    status: 'QUARANTINED',
    excerpt: 'Suspicious instructions are isolated before documents enter the search index.',
  },
]

const ROUTING_PROFILES = [
  { id: 'local', label: 'Local', endpoint: 'Your hardware', detail: 'Connect a compatible model on your computer or private network.' },
  { id: 'cloud', label: 'Cloud API', endpoint: 'Your provider', detail: 'Bring your API key and choose which project context to share.' },
  { id: 'setup', label: 'Setup help', endpoint: 'Origo Labs', detail: 'We’ll install a local model and configure retrieval for your team.' },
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
                <SectionLabel index="04">INSIDE THE WORKBENCH</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white m-0">
                BUILT FOR <span className="text-[var(--accent-bright)]">LIVE INSPECTION.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--muted-dark)] m-0">
              Try the review controls, explore document permissions and open the desktop captures.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* BENTO 1: One-Operation Human Approval Gate */}
            <div className="lg:col-span-6 studio-card p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--accent-bright)]">
                    01 / HUMAN REVIEW
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenImage('projects.webp', 'Indra v2.0.0-setu — Local AI (indra-k2-horizon) on pulsepay-checkout')}
                    className="font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>RAW UI</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  Approve Changes Before They Run
                </h3>
                <p className="text-sm text-[var(--muted-dark)] m-0">
                  Review the proposed action and its scope. Approve it once or decline it.
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 space-y-3">
                <div className="flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-white">Run project checks</span>
                  <span
                    className={`px-2 py-0.5 rounded ${
                      approvalStatus === 'approved'
                        ? 'bg-[var(--signal)]/20 text-[var(--signal)]'
                        : approvalStatus === 'rejected'
                        ? 'bg-red-500/20 text-red-300'
                        : 'bg-[var(--ember)]/20 text-[var(--ember)]'
                    }`}
                  >
                    {approvalStatus.toUpperCase()}
                  </span>
                </div>
                <div className="font-mono-tech text-[11px] text-[var(--muted-dark)]">
                  Selected folder · Isolated execution
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setApprovalStatus('approved')}
                    className="px-3.5 py-1.5 rounded-lg bg-[var(--signal)] text-[#09090b] font-mono-tech text-[11px] font-bold hover:opacity-90 cursor-pointer"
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

            {/* Document retrieval */}
            <div className="lg:col-span-6 studio-card p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--accent-bright)]">
                    02 / RAG &amp; EMBEDDINGS
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenImage('knowledge.webp', 'Indra v2.0.0-setu — Knowledge Vault FLAT500 Cited Search (5.35 ms)')}
                    className="font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>RAW UI</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  Search Your Project Files
                </h3>
                <p className="text-sm text-[var(--muted-dark)] m-0">
                  We can tailor the embedding model to your documents and hardware. RAG uses relevant passages to ground each answer.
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
                        activeDoc.status === 'CURRENT' ? 'text-[var(--signal)]' : 'text-[var(--ember)]'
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

            {/* Provider choice */}
            <div className="lg:col-span-5 studio-card p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--ember)]">
                    03 / MODEL PROVIDERS
                  </span>
                  <a href="#pilot-form" className="font-mono-tech text-[10px] text-[var(--accent-bright)] hover:underline">GET SETUP HELP</a>
                </div>
                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  Choose Where Your AI Runs
                </h3>
                <p className="text-sm text-[var(--muted-dark)] m-0">
                  Connect any compatible local model or cloud API. We can also set up a local model for you.
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 space-y-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {ROUTING_PROFILES.map((prof, idx) => (
                    <button
                      key={prof.id}
                      type="button"
                      aria-pressed={routingIdx === idx}
                      onClick={() => setRoutingIdx(idx)}
                      className={`py-2 px-2 rounded-lg font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                        routingIdx === idx
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-bold'
                          : 'bg-white/5 text-[var(--muted-dark)] border-white/10 hover:text-white'
                      }`}
                    >
                      {prof.label}
                    </button>
                  ))}
                </div>
                <div className="p-3 rounded-lg bg-[#111118] border border-white/10 font-mono-tech text-[11px] space-y-1">
                  <div className="flex items-center gap-1.5 text-white">
                    <Lock className="w-3 h-3 text-[var(--accent-bright)] shrink-0" />
                    <span className="truncate">{activeRoute.endpoint}</span>
                  </div>
                  <div className="text-[10px] text-[var(--muted-dark)]">{activeRoute.detail}</div>
                </div>
              </div>
            </div>

            {/* BENTO 4: Live Test Verifier Output */}
            <div className="lg:col-span-7 studio-card p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--signal)]">
                    04 / VERIFICATION
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenImage('artifacts.webp', 'Indra v2.0.0-setu — Real VS Code Side-by-Side Diff (Accept All / Reject All)')}
                      className="font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>VS CODE DIFF</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenImage('voice-ember.webp', 'Indra v2.0.0-setu — Live Docker Sandbox Container (/root/demo/fibonacci.rs)')}
                      className="font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>DOCKER</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenImage('audit-ledger.webp', 'Indra v2.0.0-setu — Signed SHA-256 + Ed25519 Activity Ledger (432 events)')}
                      className="font-mono-tech text-[10px] text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>AUDIT</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  Verify the Results
                </h3>
                <p className="text-sm text-[var(--muted-dark)] m-0">
                  Compare the proposed changes with the files produced and check the test log before accepting the result.
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 font-mono-tech text-[11px] space-y-1.5 overflow-x-auto">
                <div className="flex items-center gap-2 text-[var(--muted-dark)] pb-1.5 border-b border-white/10">
                  <Terminal className="w-3.5 h-3.5 text-[var(--signal)]" />
                  <span>Review the run</span>
                </div>
                <div className="text-white/80">Changes · Inspect the file diff</div>
                <div className="text-white/80">Checks · Review test output and failures</div>
                <div className="text-white/80">Artifacts · Open the generated files</div>
              </div>
            </div>
          </div>
          <ContinuityPanel />
        </div>
      </section>

      {/* [05] HOW IT WORKS — Warm Cream Vertical Tick-Ruler Timeline with Unified Rounded Cards */}
      <section
        id="workflow"
        className="arch-grid arch-section bg-[var(--bg-cream)] text-[var(--ink-dark)] py-20 sm:py-28 border-b border-black/15"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="mb-6">
            <SectionLabel index="05" light>
              HOW IT WORKS
            </SectionLabel>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-8">
              <h2 className="kyma-h2 text-[#09090b] m-0">
                FROM FOLDER GRANT TO{' '}
                <span className="text-[var(--accent-strong)]">SIGNED HANDOFF.</span>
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
                className="absolute right-[-1.5px] top-0 w-[3px] bg-[var(--accent-strong)]"
              />
            </div>

            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="scroll-panel py-8 sm:py-10 border-b border-zinc-200 space-y-2"
              >
                <div className="flex items-center gap-2.5 font-mono-tech text-xs font-bold text-[var(--accent-strong)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-strong)]" />
                  <span>{item.step}</span>
                </div>
                <h3 className="kyma-h3 text-[#09090b] m-0">{item.title}</h3>
                <p className="text-base text-[var(--muted-light)] font-medium max-w-2xl m-0">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
