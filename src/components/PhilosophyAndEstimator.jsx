import React, { useMemo, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { XCircle, Lock, ShieldAlert, Cpu } from 'lucide-react'
import {
  BRAND,
  PROBLEM_MARQUEE_ROW_1,
  PROBLEM_MARQUEE_ROW_2,
  VALIDATION_STATS,
} from '../data/indraData'
import { FullWidthCta, ScrambleText, ScrollRevealStatement, SectionLabel } from './Primitives'

export function PhilosophyAndEstimator() {
  // Interactive Scope & Privacy Estimator state
  const [filesCount, setFilesCount] = useState(120)
  const [weeklyRuns, setWeeklyRuns] = useState(25)
  const [inferenceMode, setInferenceMode] = useState('local') // 'local' | 'vllm' | 'hosted'
  const [strictGuard, setStrictGuard] = useState(true)

  const transitionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: transitionRef,
    offset: ['start 0.85', 'end 0.2'],
  })

  const sectionBg = useTransform(
    scrollYProgress,
    [0, 0.22, 0.78, 1],
    ['#f4f4e8', '#060608', '#060608', '#f4f4e8']
  )
  const sectionText = useTransform(
    scrollYProgress,
    [0, 0.22, 0.78, 1],
    ['#050505', '#f5f5eb', '#f5f5eb', '#050505']
  )

  const estimate = useMemo(() => {
    const baseModelMb = 23 // Compact quantized MiniLM footprint observed in knowledge.webp
    const indexMb = Math.max(1, Math.round(filesCount * 0.045))
    const totalLocalMb = baseModelMb + indexMb
    const checkpoints = weeklyRuns * (strictGuard ? 3 : 1)

    let boundary = '100% ON-DEVICE (ZERO PROMPT EGRESS)'
    let posture = 'Offline MiniLM + Local OpenAI-Compatible Endpoint'
    if (inferenceMode === 'vllm') {
      boundary = 'LOOPBACK + ED25519 SIGNED WEIGHTS'
      posture = 'origo_runtime.verified_vllm (Read-only safetensors mount)'
    } else if (inferenceMode === 'hosted') {
      boundary = 'SCOPED EXCERPTS TO CHOSEN API ONLY'
      posture = 'Local MiniLM indexing · Explicit provider credentials'
    }

    return {
      totalLocalMb,
      indexMb,
      checkpoints,
      boundary,
      posture,
    }
  }, [filesCount, weeklyRuns, inferenceMode, strictGuard])

  return (
    <section id="philosophy" className="bg-[var(--bg-cream)] text-[var(--ink-dark)] border-b border-black/15">
      {/* Part A: Editorial Statement & Verified Stats */}
      <div className="arch-grid arch-section pt-20 sm:pt-28 pb-16">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-8">
            <SectionLabel index="02" light>
              WHO WE ARE & VERIFIED FACTS
            </SectionLabel>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start mb-16">
            <div className="lg:col-span-8">
              <ScrollRevealStatement
                text="MODELS PROPOSE WORK. HARNESSES OWN PERMISSIONS. EVIDENCE PROVES THE RESULT."
                highlights={['HARNESSES', 'PERMISSIONS', 'EVIDENCE']}
              />
            </div>

            <div className="lg:col-span-4 border-l border-black/15 pl-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex -space-x-2">
                  {BRAND.team.map((member) => (
                    <div
                      key={member.id}
                      className="w-11 h-11 bg-[#050505] text-[var(--accent)] font-display font-extrabold text-sm flex items-center justify-center border border-black"
                      title={`${member.name} — ${member.role}`}
                    >
                      {member.monogram}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="font-display font-extrabold text-xs sm:text-sm uppercase">
                    Mihir Khatri, Kaivalya Sonawane &amp; Divya Pandey
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--muted-light)]">
                    CO-FOUNDERS · {BRAND.org.toUpperCase()}
                  </div>
                </div>
              </div>
              <p className="text-sm sm:text-base text-[var(--muted-light)] leading-relaxed font-medium">
                “The promise isn’t that the model is always right — it’s that the process is{' '}
                <strong className="text-black">inspectable and under your control.</strong>”
              </p>
            </div>
          </div>

          {/* 4 Kyma-style Stat Rows with dense vertical bar meters */}
          <div className="border-t border-black/15">
            {VALIDATION_STATS.map((stat) => (
              <div
                key={stat.unit + stat.value}
                className="grid md:grid-cols-12 gap-4 items-center py-6 border-b border-black/15 group"
              >
                <div className="md:col-span-3 flex items-baseline gap-3">
                  <span className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.04em] text-black">
                    <ScrambleText text={stat.value} />
                  </span>
                  <span className="font-mono-tech text-xs px-2 py-0.5 bg-[#050505] text-[var(--accent)] font-bold">
                    {stat.unit}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <div className="font-display font-bold text-base sm:text-xl text-black">
                    {stat.label}
                  </div>
                </div>

                <div className="md:col-span-4 flex items-center justify-end gap-1" aria-hidden="true">
                  {Array.from({ length: 20 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-7 w-1.5 transition-colors duration-300 ${
                        idx < stat.bars
                          ? 'bg-[#050505] group-hover:bg-[#3a3a35]'
                          : 'bg-black/15'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part B: Scroll-Driven Cream -> Dark -> Cream Marquee Interlude */}
      <motion.div
        ref={transitionRef}
        style={{ backgroundColor: sectionBg, color: sectionText }}
        className="py-24 sm:py-32 border-y border-black/15 overflow-hidden transition-colors"
      >
        <div className="px-[var(--pad)] max-w-[1440px] mx-auto text-center mb-14">
          <div className="font-mono-tech text-xs text-[var(--accent)] bg-[#050505] inline-block px-3 py-1 mb-5">
            [FAILURE MODES INDRA REFUSES]
          </div>
          <h2 className="kyma-h2 max-w-4xl mx-auto">
            YOUR AI WORKFLOW SHOULDN&apos;T BE A{' '}
            <span className="text-[var(--accent)]">BLACK BOX.</span>
          </h2>
        </div>

        <div className="space-y-4 marquee-wrapper select-none">
          <div className="overflow-hidden">
            <div className="animate-marquee-left gap-3">
              {[...PROBLEM_MARQUEE_ROW_1, ...PROBLEM_MARQUEE_ROW_1].map((item, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[var(--surface-dark)] text-[var(--ink-light)] border border-white/15 font-mono-tech text-xs shrink-0"
                >
                  <XCircle className="w-4 h-4 text-[var(--accent)]" />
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
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[var(--surface-dark)] text-[var(--ink-light)] border border-white/15 font-mono-tech text-xs shrink-0"
                >
                  <XCircle className="w-4 h-4 text-[var(--ember)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Part C: Interactive Trust, Privacy & Footprint Estimator (Kyma ROI Console equivalent) */}
      <div className="arch-grid arch-section py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-8">
              <div className="font-mono-tech text-xs text-[var(--muted-light)] mb-3">
                [INTERACTIVE BOUNDARY PLANNER]
              </div>
              <h2 className="kyma-h2 text-black">
                MODEL YOUR WORKSPACE <span className="underline decoration-[var(--accent)] decoration-4 underline-offset-8">BOUNDARY.</span>
              </h2>
            </div>
            <p className="lg:col-span-4 text-sm text-[var(--muted-light)] font-medium">
              Configure your folder size, weekly runs, and inference posture to inspect Indra’s local footprint and review gates before installing.
            </p>
          </div>

          <div className="bg-[var(--bg-dark)] text-[var(--ink-light)] rounded-3xl border border-black p-6 sm:p-10 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-10">
              {/* Sliders & Toggles */}
              <div className="lg:col-span-7 space-y-7">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label htmlFor="files-range" className="font-mono-tech text-xs text-[var(--muted-dark)]">
                      01 / SCOPED PROJECT DOCUMENTS
                    </label>
                    <span className="font-mono-tech text-lg font-bold text-[var(--accent)] tabular-nums">
                      {filesCount} FILES
                    </span>
                  </div>
                  <input
                    id="files-range"
                    type="range"
                    min="10"
                    max="1000"
                    step="10"
                    value={filesCount}
                    onChange={(e) => setFilesCount(Number(e.target.value))}
                    className="indra-slider"
                    style={{
                      background: `linear-gradient(90deg, var(--accent) ${((filesCount - 10) / 990) * 100}%, #272724 ${((filesCount - 10) / 990) * 100}%)`,
                    }}
                  />
                  <div className="flex justify-between font-mono-tech text-[10px] text-white/40 mt-1.5">
                    <span>10 FILES</span>
                    <span>500 FILES</span>
                    <span>1,000 FILES</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label htmlFor="runs-range" className="font-mono-tech text-xs text-[var(--muted-dark)]">
                      02 / WEEKLY AGENT TASKS
                    </label>
                    <span className="font-mono-tech text-lg font-bold text-[var(--accent)] tabular-nums">
                      {weeklyRuns} TASKS / WK
                    </span>
                  </div>
                  <input
                    id="runs-range"
                    type="range"
                    min="5"
                    max="150"
                    step="5"
                    value={weeklyRuns}
                    onChange={(e) => setWeeklyRuns(Number(e.target.value))}
                    className="indra-slider"
                    style={{
                      background: `linear-gradient(90deg, var(--accent) ${((weeklyRuns - 5) / 145) * 100}%, #272724 ${((weeklyRuns - 5) / 145) * 100}%)`,
                    }}
                  />
                  <div className="flex justify-between font-mono-tech text-[10px] text-white/40 mt-1.5">
                    <span>5 TASKS</span>
                    <span>75 TASKS</span>
                    <span>150 TASKS</span>
                  </div>
                </div>

                <div>
                  <div className="font-mono-tech text-xs text-[var(--muted-dark)] mb-3">
                    03 / MODEL INFERENCE MODE
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {[
                      ['local', 'Local Ollama / llama.cpp'],
                      ['vllm', 'Ed25519 Signed vLLM'],
                      ['hosted', 'Hosted API (Baseten / OR)'],
                    ].map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setInferenceMode(id)}
                        aria-pressed={inferenceMode === id}
                        className={`p-3 text-left font-mono-tech text-[11px] border transition-colors cursor-pointer ${
                          inferenceMode === id
                            ? 'bg-[var(--accent)] text-[#050505] border-[var(--accent)] font-bold'
                            : 'bg-[var(--surface-dark)] text-[var(--muted-dark)] border-white/15 hover:border-white/40'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                  <div>
                    <div className="font-mono-tech text-xs text-white">
                      POST-UNTRUSTED ONE-OP HUMAN REVIEW + QUARANTINE
                    </div>
                    <div className="text-xs text-[var(--muted-dark)] mt-0.5">
                      Mandatory in Indra when untrusted tool/document text enters context.
                    </div>
                  </div>
                  <div className="inline-flex border border-white/20">
                    {[
                      [true, 'ENABLED'],
                      [false, 'STANDARD'],
                    ].map(([val, lbl]) => (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => setStrictGuard(val)}
                        aria-pressed={strictGuard === val}
                        className={`px-3.5 py-2 font-mono-tech text-[11px] transition-colors cursor-pointer ${
                          strictGuard === val
                            ? 'bg-[var(--accent)] text-[#050505] font-bold'
                            : 'bg-[var(--surface-dark)] text-[var(--muted-dark)] hover:text-white'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Output Summary */}
              <div className="lg:col-span-5 bg-[var(--surface-dark)] border border-white/15 p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="font-mono-tech text-[11px] text-[var(--muted-dark)] mb-2">
                    ESTIMATED LOCAL KNOWLEDGE FOOTPRINT
                  </div>
                  <div className="font-display font-extrabold text-5xl sm:text-6xl text-[var(--accent)] tracking-[-0.04em] tabular-nums">
                    ~{estimate.totalLocalMb} MB
                  </div>
                  <div className="font-mono-tech text-[11px] text-white/70 mt-2">
                    23 MB MiniLM ONNX BASE + ~{estimate.indexMb} MB LOCAL VECTOR INDEX
                  </div>
                </div>

                <div className="space-y-3.5 border-y border-white/10 py-5">
                  <div className="flex items-start gap-3">
                    <Lock className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">EGRESS BOUNDARY</div>
                      <div className="font-mono-tech text-xs text-white font-bold">{estimate.boundary}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Cpu className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">RECOMMENDED PROFILE</div>
                      <div className="text-xs text-white/90">{estimate.posture}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-4 h-4 text-[var(--ember)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">HUMAN APPROVAL CHECKPOINTS</div>
                      <div className="font-mono-tech text-xs text-white">
                        ~{estimate.checkpoints} SIGNED REVIEW GATES / WEEK
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-[var(--muted-dark)] leading-relaxed m-0">
                  Planning estimate based on observed 23 MB quantized MiniLM ONNX index size. Actual disk/RAM usage depends on document extraction and chosen model weights.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <FullWidthCta href="#verification" variant="light" prefix="SHA">
              INSPECT RELEASE CHECKSUMS & TEST LEDGER
            </FullWidthCta>
          </div>
        </div>
      </div>
    </section>
  )
}
