import React, { useMemo, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { XCircle, Lock, ShieldAlert, Cpu } from 'lucide-react'
import {
  BRAND,
  PROBLEM_MARQUEE_ROW_1,
  PROBLEM_MARQUEE_ROW_2,
} from '../data/indraData'
import { ScrollRevealStatement, SectionLabel } from './Primitives'

export function PhilosophyAndEstimator() {
  const [filesCount, setFilesCount] = useState(100)
  const [weeklyRuns, setWeeklyRuns] = useState(65)
  const [inferenceMode, setInferenceMode] = useState('local')
  const [strictGuard, setStrictGuard] = useState(true)

  const transitionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: transitionRef,
    offset: ['start 0.85', 'end 0.2'],
  })

  const sectionBg = useTransform(
    scrollYProgress,
    [0, 0.22, 0.78, 1],
    ['#f6f6f4', '#09090b', '#09090b', '#f6f6f4']
  )
  const sectionText = useTransform(
    scrollYProgress,
    [0, 0.22, 0.78, 1],
    ['#09090b', '#fafafa', '#fafafa', '#09090b']
  )

  const estimate = useMemo(() => {
    const spotCompute = Math.max(850, Math.round((filesCount / 100) * 3400))
    const planLabel =
      filesCount <= 60
        ? '₹15,000 / mo · Mid-Size CA Firm'
        : filesCount <= 120
        ? '₹25,000 / mo · 100-SME Pilot'
        : 'Custom · Enterprise / Multi-Office'
    const juniorSeats = Math.max(1, Math.ceil(filesCount / 28))
    const hosted = inferenceMode === 'hosted'
    const boundary = hosted
      ? 'Your own private cloud in Mumbai · Zero foreign uploads'
      : 'Local office PC / Mac mini · Stays inside your office'
    const posture = hosted
      ? `Pay-as-you-use cloud servers est. ~₹${spotCompute.toLocaleString('en-IN')}/mo for ${filesCount} SMEs (under ₹3,500/mo per 100 SMEs).`
      : `Runs privately on existing office hardware · zero cloud server bill.`

    return {
      primaryValue: hosted ? `₹${spotCompute.toLocaleString('en-IN')}` : '₹0 cloud',
      primaryCaption: hosted
        ? `EST. MONTHLY CLOUD SERVER COST (${filesCount} SMEs)`
        : 'OFFICE PC / MAC MINI · NO CLOUD FEES',
      planLabel,
      juniorSeats,
      hoursSaved: `${weeklyRuns}%`,
      auditMode: strictGuard ? 'Signed audit log (MCA Rule 11(g) ready)' : 'Standard local history',
      boundary,
      posture,
    }
  }, [filesCount, weeklyRuns, inferenceMode, strictGuard])

  return (
    <section id="philosophy" className="bg-[var(--bg-cream)] text-[var(--ink-dark)] border-b border-black/15">
      {/* Workspace planning */}
      <div className="arch-grid arch-section pt-20 sm:pt-28 pb-16">
        <div className="max-w-[1380px] mx-auto">
          <div className="mb-8">
            <SectionLabel index="03" light>
              WORKSPACE PLANNING
            </SectionLabel>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <ScrollRevealStatement
                light
                text="EXACT ACCOUNTING MATH. TOTAL DATA PRIVACY. AUDIT-READY LOGS."
                highlights={['EXACT', 'PRIVACY.', 'LOGS.']}
              />
            </div>

            <div className="lg:col-span-4 border-l border-black/15 pl-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex -space-x-2">
                  {BRAND.team.map((member) => (
                    <div
                      key={member.id}
                      className="w-10 h-10 rounded-xl bg-[#09090b] text-[var(--accent-bright)] font-display font-extrabold text-xs flex items-center justify-center border border-zinc-800"
                      title={`${member.name} — ${member.role}`}
                    >
                      {member.monogram}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="font-display font-extrabold text-xs uppercase text-black">
                    Mihir, Kaivalya &amp; Divya
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--muted-light)]">
                    CO-FOUNDERS · {BRAND.org.toUpperCase()}
                  </div>
                </div>
              </div>
              <p className="text-sm sm:text-base text-[var(--muted-light)] leading-relaxed font-medium m-0">
                “The promise isn’t that the model is always right — it’s that the process is{' '}
                <strong className="text-black">inspectable and under your control.</strong>”
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll-Driven Cream -> Dark -> Cream Marquee Interlude */}
      <motion.div
        ref={transitionRef}
        style={{ backgroundColor: sectionBg, color: sectionText }}
        className="py-20 sm:py-28 border-y border-black/15 overflow-hidden"
      >
        <div className="px-[var(--pad)] max-w-[1380px] mx-auto text-center mb-12">
          <div className="inline-block font-mono-tech text-[11px] text-[var(--accent-bright)] bg-[#121218] border border-white/15 px-3.5 py-1 rounded-full mb-5">
            FAILURE MODES INDRA REFUSES
          </div>
          <h2 className="kyma-h2 max-w-4xl mx-auto m-0">
            YOUR AI WORKFLOW SHOULDN&apos;T BE A{' '}
            <span className="text-[var(--accent-bright)]">BLACK BOX.</span>
          </h2>
        </div>

        <div className="space-y-3.5 marquee-wrapper select-none">
          <div className="overflow-hidden">
            <div className="animate-marquee-left gap-3">
              {[...PROBLEM_MARQUEE_ROW_1, ...PROBLEM_MARQUEE_ROW_1].map((item, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--surface-dark)] text-white border border-white/12 font-mono-tech text-xs shrink-0"
                >
                  <XCircle className="w-4 h-4 text-[var(--accent-bright)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="animate-marquee-right gap-3">
              {[...PROBLEM_MARQUEE_ROW_2, ...PROBLEM_MARQUEE_ROW_2].map((item, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--surface-dark)] text-white border border-white/12 font-mono-tech text-xs shrink-0"
                >
                  <XCircle className="w-4 h-4 text-[var(--ember)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Scope & Privacy Estimator on Warm Cream */}
      <div className="arch-grid arch-section py-20 sm:py-24">
        <div className="max-w-[1380px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-8">
              <div className="font-mono-tech text-xs text-[var(--muted-light)] mb-3">
                CA FIRM ROI &amp; COMPUTE PLANNER
              </div>
              <h2 className="kyma-h2 text-[#09090b] m-0">
                ESTIMATE YOUR <span className="text-[var(--accent-strong)]">RECONCILIATION SAVINGS.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 text-sm text-[var(--muted-light)] font-medium m-0">
              Slide your client count and choose cloud or office setup to see estimated server cost, staff capacity relief, and the best plan.
            </div>
          </div>

          <div className="bg-[#09090b] text-[var(--ink-light)] scroll-panel rounded-2xl border border-zinc-800 p-6 sm:p-10 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-7">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label htmlFor="files-range" className="font-mono-tech text-xs text-[var(--muted-dark)]">
                      01 / SME CLIENTS MANAGED
                    </label>
                    <span className="font-mono-tech text-lg font-bold text-[var(--accent-bright)] tabular-nums">
                      {filesCount} SMEs
                    </span>
                  </div>
                  <input
                    id="files-range"
                    type="range"
                    min="25"
                    max="500"
                    step="25"
                    value={filesCount}
                    onChange={(e) => setFilesCount(Number(e.target.value))}
                    className="indra-slider"
                    style={{
                      background: `linear-gradient(90deg, var(--accent) ${((filesCount - 25) / 475) * 100}%, #27272a ${((filesCount - 25) / 475) * 100}%)`,
                    }}
                  />
                  <div className="flex justify-between font-mono-tech text-[10px] text-white/40 mt-1.5">
                    <span>25 SMEs</span>
                    <span>250 SMEs</span>
                    <span>500 SMEs</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label htmlFor="runs-range" className="font-mono-tech text-xs text-[var(--muted-dark)]">
                      02 / TARGET RECONCILIATION HOURS CUT
                    </label>
                    <span className="font-mono-tech text-lg font-bold text-[var(--accent-bright)] tabular-nums">
                      {weeklyRuns}% SAVED
                    </span>
                  </div>
                  <input
                    id="runs-range"
                    type="range"
                    min="60"
                    max="75"
                    step="5"
                    value={weeklyRuns}
                    onChange={(e) => setWeeklyRuns(Number(e.target.value))}
                    className="indra-slider"
                    style={{
                      background: `linear-gradient(90deg, var(--accent) ${((weeklyRuns - 60) / 15) * 100}%, #27272a ${((weeklyRuns - 60) / 15) * 100}%)`,
                    }}
                  />
                  <div className="flex justify-between font-mono-tech text-[10px] text-white/40 mt-1.5">
                    <span>60%</span>
                    <span>65%–70%</span>
                    <span>75%</span>
                  </div>
                </div>

                <div>
                  <div className="font-mono-tech text-xs text-[var(--muted-dark)] mb-3">
                    03 / DEPLOYMENT ENVIRONMENT
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {[
                      ['hosted', 'Private cloud (Mumbai)'],
                      ['local', 'Office PC / Mac mini'],
                    ].map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setInferenceMode(id)}
                        aria-pressed={inferenceMode === id}
                        className={`p-3 rounded-xl text-left font-mono-tech text-[11px] border transition-colors cursor-pointer ${
                          inferenceMode === id
                            ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-bold'
                            : 'bg-[#121218] text-[var(--muted-dark)] border-white/10 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
                  <div>
                    <div className="font-mono-tech text-xs text-white">
                      DPDP &amp; MCA RULE 11(g) SIGNED AUDIT TRAIL
                    </div>
                    <div className="text-xs text-[var(--muted-dark)] mt-0.5">
                      Every bank entry, GST check, and Tally XML voucher gets an Ed25519 receipt.
                    </div>
                  </div>
                  <div className="inline-flex rounded-full border border-white/15 bg-[#121218] p-1">
                    {[
                      [true, 'ED25519 ON'],
                      [false, 'STANDARD'],
                    ].map(([val, lbl]) => (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => setStrictGuard(val)}
                        aria-pressed={strictGuard === val}
                        className={`px-3.5 py-1.5 rounded-full font-mono-tech text-[10px] transition-colors cursor-pointer ${
                          strictGuard === val
                            ? 'bg-[var(--accent)] text-white font-bold'
                            : 'text-[var(--muted-dark)] hover:text-white'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#121218] border border-white/10 p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="font-mono-tech text-[11px] text-[var(--muted-dark)] mb-2">
                    RECOMMENDED PLAN · {estimate.planLabel.toUpperCase()}
                  </div>
                  <div className="font-display font-extrabold text-5xl sm:text-6xl text-[var(--accent-bright)] tracking-[-0.04em] tabular-nums">
                    {estimate.primaryValue}
                  </div>
                  <div className="font-mono-tech text-[11px] text-white/70 mt-2">
                    {estimate.primaryCaption}
                  </div>
                </div>

                <div className="space-y-3.5 border-y border-white/10 py-5">
                  <div className="flex items-start gap-3">
                    <Lock className="w-4 h-4 text-[var(--signal)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">DATA RESIDENCY</div>
                      <div className="font-mono-tech text-xs text-white font-bold">{estimate.boundary}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Cpu className="w-4 h-4 text-[var(--accent-bright)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">COMPUTE &amp; CAPACITY</div>
                      <div className="text-xs text-white/90">{estimate.posture}</div>
                      <div className="text-xs text-[var(--muted-dark)] mt-1">
                        Relieves heavy manual work across ~{estimate.juniorSeats} junior accountant seat{estimate.juniorSeats > 1 ? 's' : ''} (25–30 SMEs/head baseline).
                      </div>
                      <a className="inline-block mt-2 text-sm text-[var(--accent-bright)] underline" href="#download">Book a live demo</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-4 h-4 text-[var(--ember)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">RECON TIME &amp; AUDIT</div>
                      <div className="font-mono-tech text-xs text-white">
                        {estimate.hoursSaved} FEWER RECON HOURS · {estimate.auditMode.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-[var(--muted-dark)] leading-relaxed m-0">
                  Planning estimate based on our pilot design: under ₹3,500/mo cloud server cost per 100 SMEs and 60%–75% fewer reconciliation hours. Exact savings depend on statement volume and GST complexity.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
