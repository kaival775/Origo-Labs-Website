import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Shield, Eye, FileCheck2, ArrowUpRight } from 'lucide-react'
import { SCRUTINY_PILLARS, WORKBENCH_MODULES, WORKFLOW_STEPS } from '../data/indraData'
import { FullWidthCta, SectionLabel } from './Primitives'

function ModuleCard({ mod, onOpenImage }) {
  const [subView, setSubView] = useState(
    mod.voiceVariants ? mod.voiceVariants[0].file : mod.image
  )

  return (
    <div className="py-14 sm:py-20">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3 font-mono-tech text-sm">
            <span className="text-[var(--accent)] font-bold">[{mod.num}]</span>
            <span className="h-px flex-1 bg-white/15" />
          </div>

          <h3 className="kyma-h3 text-white">{mod.title}</h3>

          <p className="text-base text-[var(--muted-dark)] leading-relaxed m-0">
            {mod.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {mod.capabilities.map((cap) => (
              <span
                key={cap}
                className="px-3 py-1.5 bg-[var(--surface-dark)] border border-white/15 font-mono-tech text-[11px] text-white"
              >
                {cap}
              </span>
            ))}
          </div>

          <p className="font-mono-tech text-xs text-[var(--accent)] pt-2 m-0">
            {mod.quote}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-white/15 bg-[#0b0b0a]">
            {(mod.secondaryImage || mod.voiceVariants) && (
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-white/10 bg-[var(--surface-dark)]">
                <span className="font-mono-tech text-[10px] text-[var(--muted-dark)]">
                  WORKBENCH CAPTURE
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {mod.voiceVariants ? (
                    mod.voiceVariants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSubView(v.file)}
                        className={`px-2.5 py-1 font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                          subView === v.file
                            ? 'bg-[var(--accent)] text-[#050505] border-[var(--accent)] font-bold'
                            : 'border-white/15 text-[var(--muted-dark)] hover:text-white'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setSubView(mod.image)}
                        className={`px-2.5 py-1 font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                          subView === mod.image
                            ? 'bg-[var(--accent)] text-[#050505] border-[var(--accent)] font-bold'
                            : 'border-white/15 text-[var(--muted-dark)] hover:text-white'
                        }`}
                      >
                        Primary
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubView(mod.secondaryImage)}
                        className={`px-2.5 py-1 font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                          subView === mod.secondaryImage
                            ? 'bg-[var(--accent)] text-[#050505] border-[var(--accent)] font-bold'
                            : 'border-white/15 text-[var(--muted-dark)] hover:text-white'
                        }`}
                      >
                        Secondary
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => onOpenImage(subView, mod.title)}
              className="block w-full relative group cursor-zoom-in overflow-hidden bg-[#080807]"
              aria-label={`Enlarge ${mod.title} screenshot`}
            >
              <img
                src={`./${subView}`}
                alt={mod.alt}
                loading="lazy"
                className="w-full aspect-[16/10] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#050505]/90 border border-white/20 font-mono-tech text-[10px] text-white group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] inline-flex items-center gap-1">
                ENLARGE <ArrowUpRight className="w-3 h-3" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function WorkbenchAndWorkflow({ onOpenImage }) {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.65'],
  })
  const progressHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const pillarIcons = [Shield, Eye, FileCheck2]

  return (
    <>
      {/* [03] WORKBENCH DEEP DIVE */}
      <section
        id="workbench"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/15">
            <div className="lg:col-span-8">
              <div className="mb-5">
                <SectionLabel index="03">WHAT WE BUILT</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white">
                FOUR LAYERS OF{' '}
                <span className="text-[var(--accent)]">INSPECTABLE CONTROL.</span>
              </h2>
            </div>
            <p className="lg:col-span-4 text-sm sm:text-base text-[var(--muted-dark)] font-medium m-0">
              Real captures from an isolated Indra workbench — never mockups.
            </p>
          </div>

          <div>
            {WORKBENCH_MODULES.map((mod, idx) => (
              <React.Fragment key={mod.id}>
                <ModuleCard mod={mod} onOpenImage={onOpenImage} />
                {idx < WORKBENCH_MODULES.length - 1 && (
                  <div className="h-6 w-full bg-hatch-dark border-y border-white/10" aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="pt-10 border-t border-white/15 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h3 className="kyma-h3 text-white m-0">
                INSPECT THE SOURCE. VERIFY EVERY HASH.
              </h3>
            </div>
            <div className="lg:col-span-5">
              <FullWidthCta href="#tiers" prefix="MIT">
                SEE DOWNLOADS &amp; PILOTS
              </FullWidthCta>
            </div>
          </div>
        </div>
      </section>

      {/* [04] HOW IT WORKS — Clean Kyma Vertical Tick-Ruler Timeline */}
      <section
        id="workflow"
        className="arch-grid arch-section bg-[var(--bg-cream)] text-[var(--ink-dark)] py-20 sm:py-28 border-b border-black/15"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-6">
            <SectionLabel index="04" light>
              HOW IT WORKS
            </SectionLabel>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-8">
              <h2 className="kyma-h2 text-black">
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
              {Array.from({ length: 32 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`block h-px bg-black/25 ${idx % 4 === 0 ? 'w-5 sm:w-7 bg-black/60' : 'w-2.5 sm:w-4'}`}
                />
              ))}
              <motion.div
                style={{ height: progressHeight }}
                className="absolute right-[-1.5px] top-0 w-[3px] bg-[var(--accent)] shadow-[0_0_14px_rgba(124,244,202,0.8)]"
              />
            </div>

            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="py-8 sm:py-11 border-b border-black/15 space-y-2.5"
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

          <div className="mt-20 pt-14 border-t border-black/15">
            <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
              <div className="lg:col-span-7">
                <div className="font-mono-tech text-xs text-[var(--muted-light)] mb-2">
                  [BUILT FOR SCRUTINY]
                </div>
                <h3 className="kyma-h3 text-black m-0">
                  TRANSPARENT BY DEFAULT.
                </h3>
              </div>
              <p className="lg:col-span-5 text-base text-[var(--muted-light)] font-medium m-0">
                No hidden host escapes or inflated claims.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {SCRUTINY_PILLARS.map((pillar, idx) => {
                const Icon = pillarIcons[idx] || Shield
                return (
                  <div
                    key={pillar.title}
                    className="p-6 bg-white border border-black/15 flex flex-col gap-3.5 hover:border-black transition-colors"
                  >
                    <div className="w-10 h-10 bg-[#050505] text-[var(--accent)] flex items-center justify-center">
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
        </div>
      </section>
    </>
  )
}
