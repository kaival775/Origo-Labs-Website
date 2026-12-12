import React, { useState } from 'react'
import { Check, Copy, AlertTriangle, CheckCircle2, ArrowUpRight, Play, Eye } from 'lucide-react'
import {
  BRAND,
  CHECKSUM_RECORDS,
  INTEGRATIONS,
  LINKS,
  OPEN_LIMITS,
  VERIFIED_CHECKS,
} from '../data/indraData'
import { EcosystemIcon, FullWidthCta, ScrambleText, SectionLabel } from './Primitives'

export function ProofAndVerification({ onOpenImage, onOpenManifest }) {
  const [copiedHash, setCopiedHash] = useState(null)

  const handleCopy = (sha, file) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`${sha}  ${file}`).catch(() => {})
    }
    setCopiedHash(file)
    window.setTimeout(() => setCopiedHash(null), 2000)
  }

  return (
    <>
      {/* [05] FEATURED RECORDED RUN — Interactive Proof Card (raw captures open on demand) */}
      <section
        id="recorded-run"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/[0.08]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="mb-6">
            <SectionLabel index="06">RECORDED RUN / ATLAS CHECKOUT</SectionLabel>
          </div>

          <div className="scroll-panel rounded-2xl border border-white/10 bg-[var(--surface-dark)] p-6 sm:p-10 mb-8">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="font-mono-tech text-xs text-[var(--accent-bright)]">
                  NOV 02, 2026 · REPRODUCIBLE CHECKOUT BENCHMARK
                </div>
                <h2 className="kyma-h2 text-white m-0">
                  3 FAILING TESTS →{' '}
                  <span className="text-[var(--signal)]">12 PASSING</span>{' '}
                  IN 0.001s.
                </h2>
                <p className="text-base text-[var(--muted-dark)] leading-relaxed max-w-xl m-0">
                  Indra repaired <code className="text-white">examples/atlas-checkout</code> using{' '}
                  <strong className="text-white">meta-models/muse-spark-open-1026</strong> via Baseten, keeping protected inputs byte-identical.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenImage('real-tests.webp', 'Recorded run output: 12 passing tests in 0.001s')
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 font-mono-tech text-xs text-white hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>VIEW RECORDED TEST LOG</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenImage('real-model.webp', 'Recorded Model Settings: baseten · meta-models/muse-spark-open-1026')
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 font-mono-tech text-xs text-white hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>VIEW MODEL ATTRIBUTION</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#09090d] rounded-2xl border border-white/10 p-6 space-y-5">
                <div className="space-y-3 font-mono-tech text-xs border-b border-white/10 pb-5">
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--muted-dark)]">MODEL</span>
                    <span className="text-white">Baseten · muse-spark-open-1026</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--muted-dark)]">FIXTURE</span>
                    <span className="text-white">examples/atlas-checkout</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--muted-dark)]">VERIFIER</span>
                    <span className="text-[var(--signal)]">verify_demo.py · EXIT 0</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="font-display font-extrabold text-4xl text-[var(--signal)]">
                      <ScrambleText text="12/12" />
                    </div>
                    <div className="font-mono-tech text-[11px] text-[var(--muted-dark)] mt-1">
                      TESTS PASSING
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-4xl text-white">0.001s</div>
                    <div className="font-mono-tech text-[11px] text-[var(--muted-dark)] mt-1">
                      SUITE RUNTIME
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FullWidthCta href={LINKS.film} target="_blank" rel="noreferrer" prefix={<Play className="w-4 h-4 fill-current" />}>
              WATCH 3-MIN REAL DEMO
            </FullWidthCta>
            <FullWidthCta href={LINKS.recordedRun} target="_blank" rel="noreferrer" prefix="GIT">
              REPLAY RECORDED OUTPUTS
            </FullWidthCta>
          </div>
        </div>
      </section>

      {/* [06] AUTHENTICITY, CHECKSUMS & OPEN LIMITS */}
      <section
        id="verification"
        className="arch-grid arch-section bg-[var(--bg-deep)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/[0.08]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-8">
              <div className="mb-5">
                <SectionLabel index="07">VERIFY EVERYTHING</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white m-0">
                PUBLISHED <span className="text-[var(--accent-bright)]">SHA-256 DIGESTS</span> &amp; OPEN LIMITS.
              </h2>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onOpenManifest}
                className="px-4 py-3 rounded-full bg-[var(--surface-dark)] border border-white/15 font-mono-tech text-xs text-white hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                OPEN FULL VALIDATION JSON ↗
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 mb-10">
            <div className="lg:col-span-7 scroll-panel rounded-2xl bg-[var(--surface-dark)] border border-white/10 p-6 space-y-4">
              <div className="font-mono-tech text-xs text-[var(--signal)] flex items-center gap-2 pb-3 border-b border-white/10">
                <CheckCircle2 className="w-4 h-4" />
                <span>OBSERVED PASSING CHECKS ({BRAND.tag})</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {VERIFIED_CHECKS.map((chk) => (
                  <div key={chk.scope} className="p-3.5 rounded-xl bg-[#09090d] border border-white/10">
                    <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">{chk.scope}</div>
                    <div className="font-display font-bold text-sm text-white mt-1">{chk.result}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 scroll-panel rounded-2xl bg-[var(--surface-dark)] border border-[var(--ember)]/35 p-6">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--ember)] mb-4 pb-3 border-b border-white/10">
                <AlertTriangle className="w-4 h-4" />
                <span>CANDID LIMITS · NOT YET VERIFIED</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[var(--muted-dark)] pl-4 list-disc m-0">
                {OPEN_LIMITS.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CHECKSUM_RECORDS.map((rec) => {
              const isCopied = copiedHash === rec.file
              return (
                <div
                  key={rec.file}
                  className="p-4 scroll-panel rounded-2xl bg-[var(--surface-dark)] border border-white/10 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="font-mono-tech text-xs font-bold text-white break-all">{rec.file}</div>
                    <div className="font-mono-tech text-[10px] text-[var(--muted-dark)] mt-1">{rec.size}</div>
                    <div className="font-mono-tech text-[10px] text-[var(--accent-bright)] mt-3 break-all">
                      {rec.sha256.slice(0, 20)}…{rec.sha256.slice(-8)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(rec.sha256, rec.file)}
                    className="w-full py-2 px-3 rounded-lg bg-[#09090d] border border-white/15 font-mono-tech text-[10px] text-white hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-[var(--signal)]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'COPIED SHA-256' : 'COPY SHA-256'}</span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* [07] INTEGRATIONS CHECKERBOARD */}
      <section
        id="integrations"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/[0.08]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="mb-5">
                <SectionLabel index="08">INTEGRATIONS</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white m-0">
                ZERO LOCK-IN ACROSS <span className="text-[var(--accent-bright)]">MODELS &amp; RUNTIMES.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--muted-dark)] font-medium m-0">
              Swap local engines, hosted APIs, and sandboxes without rewriting workflows.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-white/10 scroll-panel rounded-2xl overflow-hidden">
            {INTEGRATIONS.map((item, idx) => {
              const row = Math.floor(idx / 4)
              const col = idx % 4
              const isHatched = (row + col) % 2 === 1
              return (
                <div
                  key={item.id}
                  className={`border-r border-b border-white/10 aspect-[4/3] sm:aspect-square p-6 flex flex-col items-center justify-center gap-3 text-center transition-colors group ${
                    isHatched ? 'bg-hatch-dark bg-[var(--bg-deep)]' : 'bg-[var(--bg-dark)]'
                  } hover:bg-[var(--surface-dark)]`}
                >
                  <div className="text-white/80 group-hover:text-[var(--accent-bright)] group-hover:scale-110 transition-all duration-300">
                    <EcosystemIcon id={item.id} className="w-8 h-8 sm:w-9 sm:h-9" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-[var(--muted-dark)] group-hover:text-white">
                    {item.name}
                  </span>
                </div>
              )
            })}

            <a
              href={`${LINKS.guide}providers.md`}
              target="_blank"
              rel="noreferrer"
              className="border-r border-b border-white/10 aspect-[4/3] sm:aspect-square p-6 flex flex-col items-center justify-center gap-2 text-center bg-[var(--accent)] text-white hover:bg-[var(--accent-strong)] transition-colors group"
            >
              <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">+MIT OPEN</span>
              <span className="font-mono-tech text-[11px] font-bold flex items-center gap-1">
                <span>12 SKILLS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
