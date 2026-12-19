/*
From Uiverse.io by JulanDeAlb - https://uiverse.io/JulanDeAlb/tall-swan-6
MIT License, Copyright (c) JulanDeAlb (JulanDeAlb)
*/
import { DownloadLink } from './ActionButtons'
import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { BRAND, NAV_SECTIONS } from '../data/indraData'
import { useLatestRelease } from '../context/ReleaseContext'
import { IndraLogoMark } from './Primitives'

function PrimaryLink({ href, children }) {
  return (
    <a href={href} className="primary-link" aria-label={children}>
      <span aria-hidden="true">
        {Array.from(children, (letter, i) => (
          <span key={i} style={{ '--delay': i * 16 + 'ms' }}>{letter}</span>
        ))}
      </span>
    </a>
  )
}

export function Navbar() {
  const release = useLatestRelease()
  const [menuOpen, setMenuOpen] = useState(false)
  const reducedMotion = useReducedMotion()
  const [clock, setClock] = useState('IST · INDIA')

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
        setClock(`${formatted} IST`)
      } catch {
        setClock('INDIA · LOCAL')
      }
    }
    updateClock()
    const id = window.setInterval(updateClock, 15000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, setMenuOpen])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#09090b]/85 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="flex items-center justify-between h-[72px] px-[var(--pad)] max-w-[1600px] mx-auto">
          <a
            href="#overview"
            className="inline-flex items-center gap-2.5 text-white no-underline group"
            aria-label="Indra by Origo Labs home"
          >
            <IndraLogoMark className="w-7 h-7 text-[var(--accent-bright)] transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-display font-extrabold text-lg tracking-[-0.04em] uppercase flex items-center gap-1.5">
              <span>INDRA</span>
              <span className="hidden sm:inline font-mono-tech text-[10px] text-[var(--muted-dark)] font-medium">
                / ORIGO LABS
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-7 font-mono-tech text-[11px] text-[var(--muted-dark)]" aria-label="Primary">
            <PrimaryLink href="#architecture">Architecture</PrimaryLink>
            <PrimaryLink href="#workbench">Workbench</PrimaryLink>
            <PrimaryLink href="#recorded-run">Proof</PrimaryLink>
            <PrimaryLink href="./blog/">Blog</PrimaryLink>
            <PrimaryLink href="#builder">Founders</PrimaryLink>
            <PrimaryLink href="#pilot-form">Contact us</PrimaryLink>
            <span className="text-white/20">|</span>
            <span className="tabular-nums text-[var(--accent-bright)]">{clock}</span>
          </nav>

          <div className="flex items-center gap-2.5">
            <DownloadLink compact>Get {release.tag}</DownloadLink>

            <span className="w-[92px]" aria-hidden="true" />
          </div>
        </div>
      </header>

      {/* Keep the toggle above the sliding panel throughout both transitions. */}
      <div
        className="fixed inset-x-0 top-0 z-50 pointer-events-none"
        role={menuOpen ? 'dialog' : undefined}
        aria-modal={menuOpen || undefined}
        aria-label={menuOpen ? 'Full navigation menu' : undefined}
      >
        <div className="relative mx-auto max-w-[1600px] px-[var(--pad)]">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu-overlay"
            onClick={() => setMenuOpen(open => !open)}
            className="origo-menu-toggle pointer-events-auto absolute top-[17px] right-[var(--pad)] z-10 inline-flex w-[92px] h-[38px] items-center justify-center gap-1 rounded-full bg-[var(--surface-dark)] text-zinc-300 border border-white/10 font-mono-tech text-[11px] font-bold hover:border-white/25 hover:text-white transition-colors"
          >
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22" />
              <path d="M7 16 27 16" />
            </svg>
            <span className="w-[5ch]">{menuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="site-menu-overlay"
              initial={reducedMotion ? false : { transform: 'translate3d(0,-100%,0)' }}
              animate={{ transform: 'translate3d(0,0%,0)' }}
              exit={{
                transform: 'translate3d(0,-100%,0)',
                transition: { duration: reducedMotion ? 0 : 0.56, ease: [0.35, 0.12, 0.32, 1] },
              }}
              style={{ willChange: 'transform', overscrollBehavior: 'contain' }}
              transition={{ duration: reducedMotion ? 0 : 0.8, ease: [0.38, 0.08, 0.22, 1] }}
              data-lenis-prevent=""
              className="fixed inset-0 pointer-events-auto bg-[var(--bg-dark)] text-[var(--ink-light)] overflow-y-auto"
            >
              <div className="arch-grid min-h-screen px-[var(--pad)] py-5 flex flex-col justify-between">
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
                  <a
                    href="#overview"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-2.5 text-white no-underline"
                  >
                    <IndraLogoMark className="w-7 h-7 text-[var(--accent-bright)]" />
                    <span className="font-display font-extrabold text-xl tracking-[-0.05em] uppercase">
                      INDRA · ORIGO LABS
                    </span>
                  </a>


                </div>

                <div className="relative z-10 grid lg:grid-cols-12 gap-10 py-10 items-start">
                  <nav className="lg:col-span-7 grid sm:grid-cols-2 gap-x-8" aria-label="Menu sections">
                    {NAV_SECTIONS.map((item, idx) => (
                      <motion.a
                        key={item.id}
                        href={item.href || `#${item.id}`}
                        onClick={() => setMenuOpen(false)}
                        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={reducedMotion ? { duration: 0 } : { delay: 0.29 + idx * 0.045, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                        className="group flex items-baseline justify-between py-3.5 border-b border-white/10 hover:border-[var(--accent)] transition-colors"
                      >
                        <span className="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-[-0.03em] text-white group-hover:text-[var(--accent-bright)] group-hover:translate-x-1.5 transition-all">
                          {item.label}
                        </span>
                        <span className="font-mono-tech text-xs text-[var(--muted-dark)] group-hover:text-[var(--accent-bright)]">
                          {item.index}
                        </span>
                      </motion.a>
                    ))}
                  </nav>

                  <div className="lg:col-span-5 flex flex-col gap-8 lg:pl-8 lg:border-l border-white/10">
                    <div>
                      <div className="font-mono-tech text-xs text-[var(--muted-dark)] mb-2">LEADERSHIP · ORIGO LABS</div>
                      <ul className="space-y-1.5 list-none p-0 m-0 mb-4 text-sm text-[var(--muted-dark)]">
                        <li><strong className="text-white">Mihir Khatri</strong> — Founder &amp; CEO</li>
                        <li><strong className="text-white">Kaivalya Sonawane</strong> — Co-Founder &amp; CTO</li>
                        <li><strong className="text-white">Divya Pandey</strong> — Co-Founder &amp; CFO</li>
                      </ul>
                      <div className="flex flex-col gap-2">
                        <a
                          href={`mailto:${BRAND.founder.email}`}
                          className="inline-block w-fit px-3 py-1 rounded-full bg-[var(--accent)] text-white font-mono-tech text-xs font-bold"
                        >
                          {BRAND.founder.email}
                        </a>
                      </div>
                    </div>

                    <div>
                      <div className="font-mono-tech text-xs text-[var(--muted-dark)] mb-3">REPOSITORY &amp; DOCS</div>
                      <div className="grid grid-cols-2 gap-2.5 font-mono-tech text-xs">
                        {[
                          ['GitHub Source', BRAND.repo],
                          ['Handbook', BRAND.handbookUrl],
                          [`Release ${release.codename || release.tag}`, release.releaseUrl],
                          ['SHA256SUMS', release.sha256Url],
                          ['LinkedIn', BRAND.founder.linkedin],
                        ].map(([label, href]) => (
                          <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--surface-dark)] border border-white/10 text-white hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                          >
                            <span>{label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 border-t border-white/10 pt-4 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[var(--muted-dark)]">
                  <span>WINDOWS x64 {release.isPrerelease ? 'CANDIDATE' : 'RELEASE'} · {release.tag}{release.codename ? ` (${release.codename.toUpperCase()})` : ''} · MIT LICENSE</span>
                  <span>LOCAL-FIRST · LOOPBACK DEFAULT · APPROVAL-FIRST</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
