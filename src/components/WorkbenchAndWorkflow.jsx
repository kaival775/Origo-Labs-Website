import { ContinuityPanel } from './ContinuityPanel'
import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  CheckCircle2,
  Search,
  Lock,
  ArrowUpRight,
  AlertTriangle,
  ShieldCheck,
  FileCheck2,
  IndianRupee,
} from 'lucide-react'
import { WORKFLOW_STEPS } from '../data/indraData'
import { SectionLabel } from './Primitives'

const RETRIEVAL_CHIPS = [
  {
    q: 'GST Match (GSTR-2B)',
    source: 'Purchase register vs. GSTR-2B / IMS',
    status: 'MATCHED',
    excerpt: 'Compares supplier GSTINs, invoice dates, taxable values, and LUT status so every claim matches supplier filings.',
  },
  {
    q: 'ITC & Slab Alerts',
    source: 'Rule 88D (DRC-01C) & GST Slab Check',
    status: 'NEEDS REVIEW',
    excerpt: 'Spots invoices at risk of blocked input tax credit, missed LUTs, or wrong GST slabs before the 10th–14th deadline.',
  },
]

const ROUTING_PROFILES = [
  {
    id: 'local',
    label: 'Office PC / Mac',
    endpoint: 'Right inside your office',
    detail: 'Best for teams that want zero cloud servers. Client statements never leave your office computer.',
  },
  {
    id: 'vpc',
    label: 'Private Cloud (India)',
    endpoint: 'Your own AWS Mumbai account',
    detail: 'Pay-as-you-use servers that turn off when idle — typically under ₹3,500/month for 100 SME clients.',
  },
  {
    id: 'pilot',
    label: '30-Day Pilot',
    endpoint: '₹25,000 / month · up to 100 SMEs',
    detail: 'Test on your real bank PDFs & GSTR-2B files with hands-on setup from our founders.',
  },
]

const VERIFICATION_CHECKS = [
  {
    Icon: FileCheck2,
    title: 'Bank statements balanced',
    detail: 'HDFC, ICICI, SBI & 25+ formats checked so every opening and closing balance matches to the rupee.',
  },
  {
    Icon: IndianRupee,
    title: 'GST & TDS rules verified',
    detail: 'GSTR-2B / IMS reconciliation, Rule 88D credit flags, and Tax Year 2026-27 TDS rates applied consistently.',
  },
  {
    Icon: ShieldCheck,
    title: 'Tamper-proof audit record saved',
    detail: 'Every edit and export is digitally signed (Ed25519) — ready for MCA Rule 11(g) and DPDP reviews.',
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

  return (
    <>
      {/* [04] WHAT YOU GET — Plain-English Interactive Preview for CA Firms & Finance Teams */}
      <section
        id="workbench"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/[0.08]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="mb-4">
                <SectionLabel index="04">WHAT&apos;S INCLUDED</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white m-0">
                SIMPLE CONTROLS. <span className="text-[var(--accent-bright)]">NO SURPRISES.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--muted-dark)] m-0">
              Built for accountants and business owners — click around below to see how your team reviews, checks, and approves work before anything hits the books.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* CARD 1: Human Review Before Exporting */}
            <div className="lg:col-span-6 studio-card p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--accent-bright)]">
                    01 / REVIEW BEFORE POSTING
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenImage('finance-bank-review.jpg', 'Indra Finance OS — Bank Statement Review & Approval (Interface preview)')}
                    className="text-xs text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>See screenshot</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-2">
                  Nothing Enters Your Books Until You Approve It
                </h3>
                <p className="text-sm text-[var(--muted-dark)] leading-relaxed m-0">
                  Review extracted bank entries, category tags, and totals in one clear screen before exporting clean files for Tally Prime or Zoho Books.
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">Ready to export · March bank entries</span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      approvalStatus === 'approved'
                        ? 'bg-[var(--signal)]/20 text-[var(--signal)]'
                        : approvalStatus === 'rejected'
                        ? 'bg-red-500/20 text-red-300'
                        : 'bg-[var(--ember)]/20 text-[var(--ember)]'
                    }`}
                  >
                    {approvalStatus === 'approved'
                      ? 'Approved'
                      : approvalStatus === 'rejected'
                      ? 'Held for review'
                      : 'Waiting for review'}
                  </span>
                </div>
                <p className="text-xs text-[var(--muted-dark)] m-0">
                  HDFC, ICICI &amp; SBI statements checked · Total debits equal total credits
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setApprovalStatus('approved')}
                    className="px-4 py-2 rounded-lg bg-[var(--signal)] text-[#09090b] text-xs font-bold hover:opacity-90 cursor-pointer"
                  >
                    Approve &amp; export
                  </button>
                  <button
                    type="button"
                    onClick={() => setApprovalStatus('rejected')}
                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs font-medium hover:border-red-400 cursor-pointer"
                  >
                    Hold for review
                  </button>
                  {approvalStatus !== 'pending' && (
                    <button
                      type="button"
                      onClick={() => setApprovalStatus('pending')}
                      className="px-2.5 py-2 text-xs text-[var(--muted-dark)] hover:text-white cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* CARD 2: GST Matching & Credit Alerts */}
            <div className="lg:col-span-6 studio-card p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--accent-bright)]">
                    02 / GST RECONCILIATION
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenImage('finance-gst-recon.jpg', 'Indra Finance OS — GSTR-2B / IMS & Rule 88D Alerts (Interface preview)')}
                    className="text-xs text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>See screenshot</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-2">
                  Catch GST Mismatches Before the 10th–14th Rush
                </h3>
                <p className="text-sm text-[var(--muted-dark)] leading-relaxed m-0">
                  Matches purchase bills against supplier GST filings (GSTR-2B / IMS) and flags missed LUTs, wrong GST slabs, and blocked input tax credit (Rule 88D).
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap gap-2">
                  {RETRIEVAL_CHIPS.map((item, idx) => (
                    <button
                      key={item.q}
                      type="button"
                      onClick={() => setRetrievalIdx(idx)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                        retrievalIdx === idx
                          ? 'bg-white text-[#060608] border-white font-semibold'
                          : 'bg-white/5 text-[var(--muted-dark)] border-white/10 hover:text-white'
                      }`}
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>{item.q}</span>
                    </button>
                  ))}
                </div>

                <div className="p-3.5 rounded-lg bg-[#111118] border border-white/10 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-white">{activeDoc.source}</span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        activeDoc.status === 'MATCHED' ? 'text-[var(--signal)]' : 'text-[var(--ember)]'
                      }`}
                    >
                      {activeDoc.status === 'MATCHED' ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      )}
                      {activeDoc.status}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted-dark)] leading-relaxed m-0">{activeDoc.excerpt}</p>
                </div>
              </div>
            </div>

            {/* CARD 3: Where It Runs */}
            <div className="lg:col-span-5 studio-card p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--ember)]">
                    03 / PRIVACY &amp; SETUP
                  </span>
                  <a href="#pilot-form" className="text-xs text-[var(--accent-bright)] hover:underline">Ask about setup</a>
                </div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-2">
                  Choose Where Client Data Stays
                </h3>
                <p className="text-sm text-[var(--muted-dark)] leading-relaxed m-0">
                  Run it in your own private cloud in Mumbai or on a simple office PC/Mac mini. No client file is ever sent to foreign AI tools.
                </p>
              </div>

              <div className="rounded-xl bg-[#07070a] border border-white/10 p-4 sm:p-5 space-y-3.5">
                <div className="grid sm:grid-cols-3 gap-2">
                  {ROUTING_PROFILES.map((prof, idx) => (
                    <button
                      key={prof.id}
                      type="button"
                      aria-pressed={routingIdx === idx}
                      onClick={() => setRoutingIdx(idx)}
                      className={`py-2 px-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                        routingIdx === idx
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-semibold'
                          : 'bg-white/5 text-[var(--muted-dark)] border-white/10 hover:text-white'
                      }`}
                    >
                      {prof.label}
                    </button>
                  ))}
                </div>
                <div className="p-3.5 rounded-lg bg-[#111118] border border-white/10 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Lock className="w-3.5 h-3.5 text-[var(--accent-bright)] shrink-0" />
                    <span>{activeRoute.endpoint}</span>
                  </div>
                  <p className="text-xs text-[var(--muted-dark)] leading-relaxed m-0">{activeRoute.detail}</p>
                </div>
              </div>
            </div>

            {/* CARD 4: Plain-English Compliance Checklist */}
            <div className="lg:col-span-7 studio-card p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[11px] text-[var(--signal)]">
                    04 / CHECKED &amp; AUDIT-READY
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenImage('finance-dashboard-light.jpg', 'Indra Finance OS — Practice Overview Dashboard, Light Mode (Interface preview)')}
                      className="text-xs text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Light view</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenImage('finance-audit-log.jpg', 'Indra Finance OS — Tamper-Proof Audit Trail, MCA Rule 11(g) & DPDP Ready (Interface preview)')}
                      className="text-xs text-[var(--muted-dark)] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Audit log</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-2">
                  Every Number Double-Checked &amp; Logged
                </h3>
                <p className="text-sm text-[var(--muted-dark)] leading-relaxed m-0">
                  No AI guesswork on rupee amounts. Exact accounting rules verify every total and keep a locked history ready for statutory reviews.
                </p>
              </div>

              <div className="space-y-2.5">
                {VERIFICATION_CHECKS.map(({ Icon, title, detail }) => (
                  <div key={title} className="rounded-xl bg-[#07070a] border border-white/10 p-3.5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[var(--signal)]/12 border border-[var(--signal)]/25 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-[var(--signal)]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{title}</div>
                      <div className="text-xs text-[var(--muted-dark)] leading-relaxed mt-0.5">{detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <ContinuityPanel />
        </div>
      </section>

      {/* [05] HOW IT WORKS — Warm Cream Vertical Tick-Ruler Timeline */}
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
                FROM BANK PDF TO{' '}
                <span className="text-[var(--accent-strong)]">READY-TO-FILE BOOKS.</span>
              </h2>
            </div>
            <p className="lg:col-span-4 text-sm sm:text-base text-[var(--muted-light)] font-medium m-0">
              Four simple steps so partners stay in complete control of every client account.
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
