import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { BRAND, LINKS, NAV_SECTIONS } from '../data/indraData'
import { IndraLogoMark } from './Primitives'

export function Navbar({ menuOpen, setMenuOpen }) {
  const [clock, setClock] = useState('IST · INDIA')

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
        setClock(`${formatted} IST`)
      } catch {
        setClock('INDIA · LOCAL')
      }
    }
    updateClock()
    const id = window.setInterval(updateClock, 1000)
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
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#050505]/90 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between h-[72px] px-[var(--pad)]">
          <a
            href="#overview"
            className="inline-flex items-center gap-2.5 text-white no-underline group"
            aria-label="Indra by Origo Labs home"
          >
            <IndraLogoMark className="w-7 h-7 text-[var(--accent)] transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-display font-extrabold text-xl tracking-[-0.06em] uppercase flex items-start">
              INDRA<sup className="text-[10px] ml-0.5 font-mono-tech text-[var(--accent)]">®</sup>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-3 font-mono-tech text-[11px] text-[var(--muted-dark)] tracking-tight">
            <span className="text-white">LOCAL-FIRST AI WORKSTATION</span>
            <span className="opacity-40">·</span>
            <span>ORIGO LABS</span>
            <span className="opacity-40">·</span>
            <span className="tabular-nums text-[var(--accent)]">{clock}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#download"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 h-[42px] bg-[var(--surface-dark)] border border-white/20 text-[var(--accent)] font-mono-tech text-[11px] font-bold hover:bg-[var(--accent)] hover:text-[#050505] transition-colors"
            >
              <span>{BRAND.tag}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-menu-overlay"
              className="inline-flex items-center gap-3 px-4 h-[42px] bg-[#050505] text-[#f4f4e8] border border-white/25 border-b-2 border-b-[var(--accent)] font-mono-tech text-xs font-bold hover:bg-[var(--accent)] hover:text-[#050505] transition-colors cursor-pointer"
            >
              <span className="flex flex-col gap-[3.5px] w-4" aria-hidden="true">
                <span className="h-[1.5px] w-full bg-current" />
                <span className="h-[1.5px] w-full bg-current" />
                <span className="h-[1.5px] w-3 bg-current" />
              </span>
              <span>MENU</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Full navigation menu"
            initial={{ opacity: 0, y: '-4%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-4%' }}
            transition={{ duration: 0.34, ease: [0.2, 0.75, 0.16, 1] }}
            className="fixed inset-0 z-50 bg-[var(--bg-cream)] text-[var(--ink-dark)] overflow-y-auto"
          >
            <div className="arch-grid min-h-screen px-[var(--pad)] py-5 flex flex-col justify-between">
              <div className="relative z-10 flex items-center justify-between border-b border-black/15 pb-4">
                <a
                  href="#overview"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2.5 text-[var(--ink-dark)] no-underline"
                >
                  <IndraLogoMark className="w-7 h-7" />
                  <span className="font-display font-extrabold text-xl tracking-[-0.06em] uppercase">
                    INDRA · ORIGO LABS
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 px-4 h-[42px] bg-[#050505] text-[#f4f4e8] font-mono-tech text-xs font-bold hover:bg-[var(--accent)] hover:text-[#050505] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>CLOSE</span>
                </button>
              </div>

              <div className="relative z-10 grid lg:grid-cols-12 gap-10 py-10 items-start">
                <nav className="lg:col-span-7 grid sm:grid-cols-2 gap-x-8" aria-label="Menu sections">
                  {NAV_SECTIONS.map((item, idx) => (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.025, duration: 0.28 }}
                      className="group flex items-baseline justify-between py-3.5 border-b border-black/15 hover:border-black transition-colors"
                    >
                      <span className="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-[-0.03em] group-hover:translate-x-1.5 transition-transform">
                        {item.label}
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--muted-light)] group-hover:text-black">
                        [{item.index}]
                      </span>
                    </motion.a>
                  ))}
                </nav>

                <div className="lg:col-span-5 flex flex-col gap-8 lg:pl-8 lg:border-l border-black/15">
                  <div>
                    <div className="font-mono-tech text-xs text-[var(--muted-light)] mb-2">[LEADERSHIP · ORIGO LABS]</div>
                    <ul className="space-y-1.5 list-none p-0 m-0 mb-4 text-sm text-black">
                      <li><strong>Mihir Khatri</strong> — Founder &amp; CEO</li>
                      <li><strong>Kaivalya Sonawane</strong> — Co-Founder &amp; CTO</li>
                      <li><strong>Divya Pandey</strong> — Co-Founder &amp; CFO</li>
                    </ul>
                    <div className="flex flex-col gap-2">
                      <a
                        href={`tel:${BRAND.founder.phone.replace(/\s+/g, '')}`}
                        className="font-mono-tech text-base underline underline-offset-4 hover:text-black/70"
                      >
                        {BRAND.founder.phone}
                      </a>
                      <a
                        href={`mailto:${BRAND.founder.email}`}
                        className="inline-block w-fit px-2 py-1 bg-[var(--accent)] text-[#050505] font-mono-tech text-sm font-bold"
                      >
                        {BRAND.founder.email}
                      </a>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono-tech text-xs text-[var(--muted-light)] mb-3">[REPOSITORY & DOCS]</div>
                    <div className="grid grid-cols-2 gap-2.5 font-mono-tech text-xs">
                      {[
                        ['GitHub Source', BRAND.repo],
                        ['Handbook', BRAND.handbookUrl],
                        ['Release RC.1', LINKS.release],
                        ['SHA256SUMS', LINKS.sha256],
                        ['LinkedIn', BRAND.founder.linkedin],
                        ['WhatsApp', BRAND.founder.whatsapp],
                      ].map(([label, href]) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between p-2.5 border border-black/15 hover:bg-[#050505] hover:text-[#f4f4e8] transition-colors"
                        >
                          <span>{label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 border-t border-black/15 pt-4 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[var(--muted-light)]">
                <span>WINDOWS x64 CANDIDATE · {BRAND.tag} · MIT LICENSE</span>
                <span>LOCAL-FIRST · LOOPBACK DEFAULT · APPROVAL-FIRST</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
