import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Star, ArrowUpRight } from 'lucide-react'
import { BRAND, ECOSYSTEM_PARTNERS, HERO_SCREENSHOTS, LINKS } from '../data/indraData'
import { EcosystemIcon, FullWidthCta, ScrambleText, SectionLabel } from './Primitives'

export function HeroSection({ onOpenDemo, onOpenImage }) {
  const [activeShotIdx, setActiveShotIdx] = useState(0)
  const currentShot = HERO_SCREENSHOTS[activeShotIdx]

  return (
    <>
      <section
        id="overview"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] pt-28 sm:pt-32 pb-16 sm:pb-24 border-b border-white/10 overflow-hidden"
      >
        <div
          className="arch-bg absolute inset-0 pointer-events-none z-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 50% 38% at 85% 14%, rgba(124, 244, 202, 0.08), transparent 70%)',
          }}
        />

        <div className="max-w-[1440px] mx-auto">
          <div className="mb-8">
            <SectionLabel index="01">ELIMINATE YOUR BLACK BOX</SectionLabel>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.2, 0.75, 0.16, 1] }}
            className="hero-h1-wrap mb-10"
          >
            <h1>
              RUN AI AGENTS WITH{' '}
              <span className="text-[var(--accent)]">[100%]</span>{' '}
              PROOF, NOT{' '}
              <span className="text-[var(--accent)]">[BLIND]</span>{' '}
              TRUST.
            </h1>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8 items-center pb-14 mb-14 border-b border-white/10">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.2, 0.75, 0.16, 1] }}
              className="lg:col-span-6 text-lg sm:text-xl text-[var(--muted-dark)] leading-relaxed font-medium m-0 max-w-xl"
            >
              <strong className="text-white font-semibold">{BRAND.fullName}</strong> lets teams inspect every folder grant, local citation, and regression test before anything ships.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.2, 0.75, 0.16, 1] }}
              className="lg:col-span-6"
            >
              <FullWidthCta href="#workbench" prefix="01">
                EXPLORE THE WORKBENCH
              </FullWidthCta>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <p className="font-display font-bold text-base sm:text-xl uppercase tracking-tight text-white m-0 max-w-2xl">
              WHAT USED TO BE A PROMPT GUESS NOW LEAVES{' '}
              <span className="text-[var(--accent)]">TEST LOGS & SIGNED AUDIT RECORDS.</span>
            </p>

            <div className="inline-flex flex-wrap gap-1" role="tablist" aria-label="Hero product frames">
              {HERO_SCREENSHOTS.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeShotIdx}
                  onClick={() => setActiveShotIdx(idx)}
                  className={`px-3 py-1.5 font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                    idx === activeShotIdx
                      ? 'bg-[var(--accent)] text-[#050505] border-[var(--accent)] font-bold'
                      : 'bg-[var(--surface-dark)] text-[var(--muted-dark)] border-white/15 hover:text-white'
                  }`}
                >
                  0{idx + 1} {shot.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clean Kyma-style Cinema Frame */}
          <div className="border border-white/15 bg-[#0b0b0a] mb-8">
            <div className="relative aspect-[16/9] max-h-[620px] w-full overflow-hidden bg-[#080807] group">
              <img
                src={`./${currentShot.file}`}
                alt={currentShot.caption}
                fetchPriority="high"
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
              />

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  aria-label="Play real recorded demo and voice interface clip"
                  className="pointer-events-auto w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[var(--accent)] text-[#050505] flex items-center justify-center shadow-[0_0_55px_rgba(124,244,202,0.45)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                >
                  <Play className="w-7 h-7 fill-current ml-1" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenImage(currentShot.file, currentShot.caption)}
                className="absolute top-3.5 right-3.5 px-3 py-1.5 bg-[#050505]/90 border border-white/20 font-mono-tech text-[10px] text-white hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                ENLARGE ↗
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 border-t border-white/15 bg-[var(--surface-dark)] font-mono-tech text-[11px] text-[var(--muted-dark)]">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-blink-dot" />
                <span className="text-white">{currentShot.caption}</span>
              </div>
              <a
                href={LINKS.film}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--accent)] hover:underline inline-flex items-center gap-1"
              >
                <span>180 SEC · REAL DEMO MP4</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2" aria-hidden="true">
                {['310', '384d', '12/12', '0', 'MIT'].map((badge) => (
                  <div
                    key={badge}
                    className="w-9 h-9 rounded-lg bg-[var(--surface-dark-2)] border border-white/25 flex items-center justify-center font-mono-tech text-[9px] font-bold text-white"
                  >
                    {badge}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-[var(--accent)] mb-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <div className="font-mono-tech text-[11px] text-white">
                  <ScrambleText text="310 REGRESSION TESTS PASSING · WINDOWS x64" />
                </div>
              </div>
            </div>

            <a
              href="#download"
              className="font-mono-tech text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1"
            >
              <span>GET {BRAND.tag}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Kyma-style Warm Cream Ecosystem Trust Strip */}
      <div className="arch-grid bg-[var(--bg-cream)] text-[var(--ink-dark)] border-b border-black/15">
        <div className="px-[var(--pad)] relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-black/15">
            {ECOSYSTEM_PARTNERS.slice(0, 4).map((partner) => (
              <div
                key={partner.id}
                className="border-r border-t lg:border-t-0 border-black/15 p-5 sm:p-6 flex items-center gap-4 min-h-[90px] bg-[var(--bg-cream)] transition-colors hover:bg-black/[0.03]"
              >
                <div className="w-10 h-10 shrink-0 border border-black/15 bg-white flex items-center justify-center text-[var(--ink-dark)]">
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
