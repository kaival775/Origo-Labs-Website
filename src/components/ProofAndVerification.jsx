import React, { useState } from 'react'
import { Check, Copy, AlertTriangle, CheckCircle2, ArrowUpRight } from 'lucide-react'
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
      {/* [05] FEATURED RECORDED RUN — Clean Kyma Case Study Rhythm */}
      <section
        id="recorded-run"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-6">
            <SectionLabel index="05">RECORDED RUN / ATLAS CHECKOUT</SectionLabel>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-7">
              <div className="font-mono-tech text-xs text-[var(--muted-dark)] mb-3">
                NOV 02, 2026 · PUBLIC REPLAY FIXTURE
              </div>
              <h2 className="kyma-h2 text-white mb-5">
                3 FAILING TESTS →{' '}
                <span className="text-[var(--accent)]">12 PASSING</span>{' '}
                IN 0.001s.
              </h2>
              <p className="text-base text-[var(--muted-dark)] leading-relaxed max-w-xl m-0">
                Repaired <code className="text-white">examples/atlas-checkout</code> using{' '}
                <strong className="text-white">meta-models/muse-spark-open-1026</strong> via Baseten, leaving protected inputs untouched.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[var(--surface-dark)] border border-white/15 p-6">
              <div className="space-y-3 font-mono-tech text-xs border-b border-white/15 pb-5 mb-5">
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
                  <span className="text-[var(--accent)]">verify_demo.py · EXIT 0</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="font-display font-extrabold text-4xl text-[var(--accent)]">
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

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <button
              type="button"
              onClick={() =>
                onOpenImage('real-tests.webp', 'Recorded run output: 12 passing tests in 0.001s')
              }
              className="group text-left border border-white/15 bg-[#0b0b0a] overflow-hidden cursor-zoom-in"
            >
              <img
                src="./real-tests.webp"
                alt="Actual recorded checkout test output showing 12 passing tests"
                loading="lazy"
                className="w-full aspect-[16/10] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="p-4 border-t border-white/10 flex items-center justify-between font-mono-tech text-xs">
                <span className="text-white">01 / TEST-RESULTS.TXT</span>
                <span className="text-[var(--accent)]">INSPECT ↗</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenImage('real-model.webp', 'Recorded Model Settings: baseten · meta-models/muse-spark-open-1026')
              }
              className="group text-left border border-white/15 bg-[#0b0b0a] overflow-hidden cursor-zoom-in"
            >
              <img
                src="./real-model.webp"
                alt="Recorded model settings showing Baseten and meta-models/muse-spark-open-1026"
                loading="lazy"
                className="w-full aspect-[16/10] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="p-4 border-t border-white/10 flex items-center justify-between font-mono-tech text-xs">
                <span className="text-white">02 / MODEL ATTRIBUTION</span>
                <span className="text-[var(--accent)]">INSPECT ↗</span>
              </div>
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FullWidthCta href={LINKS.film} target="_blank" rel="noreferrer" prefix="MP4">
              WATCH 3-MIN REAL DEMO
            </FullWidthCta>
            <FullWidthCta href={LINKS.recordedRun} target="_blank" rel="noreferrer" prefix="GIT">
              REPLAY RECORDED OUTPUTS
            </FullWidthCta>
          </div>
        </div>
      </section>

      {/* [06] AUTHENTICITY, CHECKSUMS & OPEN LIMITS — Compact Scannable Grid */}
      <section
        id="verification"
        className="arch-grid arch-section bg-[#0b0b0a] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-8">
              <div className="mb-5">
                <SectionLabel index="06">VERIFY EVERYTHING</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white">
                PUBLISHED <span className="text-[var(--accent)]">SHA-256 DIGESTS</span> &amp; OPEN LIMITS.
              </h2>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onOpenManifest}
                className="px-4 py-3 bg-[var(--surface-dark)] border border-white/20 border-b-2 border-b-[var(--accent)] font-mono-tech text-xs text-white hover:bg-[var(--accent)] hover:text-[#050505] transition-colors cursor-pointer"
              >
                OPEN FULL VALIDATION JSON ↗
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 mb-10">
            <div className="lg:col-span-7 bg-[var(--surface-dark)] border border-white/15 p-6 space-y-4">
              <div className="font-mono-tech text-xs text-[var(--accent)] flex items-center gap-2 pb-3 border-b border-white/10">
                <CheckCircle2 className="w-4 h-4" />
                <span>OBSERVED PASSING CHECKS ({BRAND.tag})</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {VERIFIED_CHECKS.map((chk) => (
                  <div key={chk.scope} className="p-3.5 bg-[#080807] border border-white/10">
                    <div className="font-mono-tech text-[10px] text-[var(--muted-dark)]">{chk.scope}</div>
                    <div className="font-display font-bold text-sm text-white mt-1">{chk.result}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[var(--surface-dark)] border border-[var(--ember)]/40 p-6">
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
                  className="p-4 bg-[var(--surface-dark)] border border-white/15 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="font-mono-tech text-xs font-bold text-white break-all">{rec.file}</div>
                    <div className="font-mono-tech text-[10px] text-[var(--muted-dark)] mt-1">{rec.size}</div>
                    <div className="font-mono-tech text-[10px] text-[var(--accent)]/85 mt-3 break-all">
                      {rec.sha256.slice(0, 20)}…{rec.sha256.slice(-8)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(rec.sha256, rec.file)}
                    className="w-full py-2 px-3 bg-[#080807] border border-white/15 font-mono-tech text-[10px] text-white hover:border-[var(--accent)] hover:text-[var(--accent)] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-[var(--accent)]" /> : <Copy className="w-3.5 h-3.5" />}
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
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="mb-5">
                <SectionLabel index="07">INTEGRATIONS</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white">
                ZERO LOCK-IN ACROSS <span className="text-[var(--accent)]">MODELS &amp; RUNTIMES.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--muted-dark)] font-medium m-0">
              Swap local engines, hosted APIs, and sandboxes without rewriting workflows.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-white/15">
            {INTEGRATIONS.map((item, idx) => {
              const row = Math.floor(idx / 4)
              const col = idx % 4
              const isHatched = (row + col) % 2 === 1
              return (
                <div
                  key={item.id}
                  className={`border-r border-b border-white/15 aspect-[4/3] sm:aspect-square p-6 flex flex-col items-center justify-center gap-3 text-center transition-colors group ${
                    isHatched ? 'bg-hatch-dark bg-[#0b0b0a]' : 'bg-[var(--bg-dark)]'
                  } hover:bg-[var(--surface-dark)]`}
                >
                  <div className="text-white/80 group-hover:text-[var(--accent)] group-hover:scale-110 transition-all duration-300">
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
              className="border-r border-b border-white/15 aspect-[4/3] sm:aspect-square p-6 flex flex-col items-center justify-center gap-2 text-center bg-[var(--accent)] text-[#050505] hover:bg-white transition-colors group"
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
