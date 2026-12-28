import { posts } from '../data/posts'
import { FounderCard } from './FounderCard'
import { BackToTop } from './ActionButtons'
import { ContactForm } from './ContactForm'
import React, { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import {
  BRAND,
  DEPLOYMENT_TIERS,
  formatReleaseSize,
  LINKS,
  NAV_SECTIONS,
  QUESTIONS,
  SOUL_CHARTER,
} from '../data/indraData'
import { useLatestRelease } from '../context/ReleaseContext'
import {
  FullWidthCta,
  IndraLogoMark,
  PixelArrow,
  ScrambleText,
  SectionLabel,
} from './Primitives'

export function BuilderTiersAndFooter() {
  const release = useLatestRelease()
  const [tierMode, setTierMode] = useState('openSource')
  const activeTiers = DEPLOYMENT_TIERS[tierMode]

  return (
    <>
      {/* [09] THE TEAM & OPERATING CHARTER — Warm Cream with Unified Rounded Studio Cards */}
      <section
        id="builder"
        className="arch-grid arch-section bg-[var(--bg-cream)] text-[var(--ink-dark)] py-20 sm:py-28 border-b border-black/15"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="mb-4">
                <SectionLabel index="08" light>
                  THE FOUNDERS
                </SectionLabel>
              </div>
              <h2 className="kyma-h2 text-[#09090b] m-0">
                BUILT BY <span className="text-[var(--accent-strong)]">ORIGO LABS.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--muted-light)] font-medium m-0">
              Meet the team from SPIT Mumbai building Indra. Talk to us about your workflow, local setup or a pilot for your team.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {BRAND.team.map((member, i) => (
              <FounderCard key={member.id} member={member} variant={i} />
            ))}
          </div>

          <div className="my-12 sm:my-16">
            <h3 className="font-display font-extrabold tracking-tight text-2xl mb-6">How we build Indra</h3>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SOUL_CHARTER.map(rule => (
                <li key={rule.code} className="border-t border-black/15 pt-4">
                  <span className="font-mono-tech text-xs text-[var(--accent-strong)]">{rule.code}</span>
                  <h4 className="font-display font-bold mt-2 mb-1">{rule.title}</h4>
                  <p className="text-sm text-[var(--muted-light)] leading-relaxed">{rule.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="p-5 rounded-2xl bg-[#09090b] text-white border border-zinc-800 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[var(--muted-dark)] m-0">
              MIT-licensed integration built on <strong className="text-white">Indra_lok</strong> &amp; Nous Research <strong className="text-white">Hermes</strong>.
            </p>
            <div className="flex gap-2">
              <a
                href={LINKS.notice}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full border border-white/20 font-mono-tech text-[11px] text-white hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] transition-colors"
              >
                NOTICE.MD ↗
              </a>
              <a
                href={LINKS.hackathon}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full border border-white/20 font-mono-tech text-[11px] text-white hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] transition-colors"
              >
                HACKATHON.MD ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* [10] ACCESS & PILOTS */}
      <section
        id="tiers"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/[0.08]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <div className="mb-4">
                <SectionLabel index="09">ACCESS &amp; PILOTS</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white m-0">
                OPEN SOURCE FIRST. <span className="text-[var(--accent-bright)]">PILOTS</span> WHEN READY.
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-white/15 bg-[var(--surface-dark)] p-1">
              {[
                ['openSource', 'OPEN SOURCE (MIT)'],
                ['pilot', 'PILOT & VALIDATION'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTierMode(key)}
                  aria-pressed={tierMode === key}
                  className={`px-4 py-2 rounded-full font-mono-tech text-xs transition-colors cursor-pointer ${
                    tierMode === key
                      ? 'bg-[var(--accent)] text-white font-bold'
                      : 'text-[var(--muted-dark)] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {activeTiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between p-6 sm:p-8 scroll-panel rounded-2xl border ${
                  tier.featured
                    ? 'bg-[var(--surface-dark-2)] border-[var(--accent)]/60 shadow-[0_0_40px_-15px_rgba(108,114,255,0.35)]'
                    : 'bg-[var(--surface-dark)] border-white/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="font-mono-tech text-xs text-[var(--muted-dark)]">{tier.period}</span>
                    <span
                      className={`font-mono-tech text-[10px] px-2.5 py-1 rounded-full font-bold ${
                        tier.featured ? 'bg-[var(--accent)] text-white' : 'border border-white/15 text-white'
                      }`}
                    >
                      {tier.tag}
                    </span>
                  </div>

                  <h3 className="kyma-h3 text-white mb-2">{tier.name}</h3>
                  <div className="font-display font-extrabold text-4xl sm:text-5xl text-[var(--accent-bright)] tracking-tight mb-4">
                    <ScrambleText text={tier.price} />
                  </div>
                  <p className="text-sm text-[var(--muted-dark)] leading-relaxed mb-6">{tier.summary}</p>

                  <ul className="space-y-3 border-t border-white/10 pt-5 mb-8 list-none p-0">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 font-mono-tech text-[11px] text-white/90">
                        <Check className="w-4 h-4 text-[var(--signal)] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={tier.href}
                  target={tier.href.startsWith('#') ? undefined : '_blank'}
                  rel={tier.href.startsWith('#') ? undefined : 'noreferrer'}
                  className="kyma-cta group"
                >
                  <span>{tier.cta}</span>
                  <span className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--accent)] text-white">
                    <PixelArrow className="w-4 h-4" />
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* [11] FAQ & ENGINEERING NOTES — Warm Cream with Unified Rounded Studio Cards */}
      <section
        id="questions"
        className="arch-grid arch-section bg-[var(--bg-cream)] text-[var(--ink-dark)] py-20 sm:py-28 border-b border-black/15"
      >
        <div className="max-w-[1380px] mx-auto space-y-24">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="mb-5">
                <SectionLabel index="10" light>
                  FAQ &amp; ENGINEERING BRIEFS
                </SectionLabel>
              </div>
              <h2 className="kyma-h2 text-[#09090b] mb-6">
                BEFORE YOU <span className="text-[var(--accent-strong)]">INSTALL.</span>
              </h2>

              <div className="p-5 studio-card-light flex items-center justify-between gap-4">
                <div>
                  <div className="font-display font-bold text-sm text-[#09090b]">Have a question?</div>
                  <div className="font-mono-tech text-[10px] text-[var(--muted-light)]">
                    MIHIR · KAIVALYA · DIVYA
                  </div>
                </div>
                <a
                  href={`mailto:${BRAND.founder.email}?subject=Indra%20Technical%20Question`}
                  className="px-4 py-2 rounded-full bg-[#09090b] text-white font-mono-tech text-[11px] font-bold hover:bg-[var(--accent-strong)] transition-colors shrink-0"
                >
                  ASK FOUNDERS ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-zinc-200">
              {QUESTIONS.map(([q, a], idx) => (
                <details key={q} open={idx === 0} className="faq-item border-b border-zinc-200 group">
                  <summary>
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-xs text-[var(--accent-strong)]">0{idx + 1}</span>
                      <span>{q}</span>
                    </span>
                    <span className="faq-chevron w-8 h-8 rounded-full border border-zinc-300 bg-white flex items-center justify-center shrink-0 transition-transform duration-300">
                      <PixelArrow className="w-4 h-4 text-[#09090b]" />
                    </span>
                  </summary>
                  <div className="pb-6 pl-8 pr-4 text-sm sm:text-base text-[var(--muted-light)] leading-relaxed">
                    {a}
                  </div>
                </details>
              ))}
            </div>
          </div>

          <div id="notes" className="pt-14 border-t border-zinc-200">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div>
                <h3 className="kyma-h2 text-[#09090b] m-0">
                  ENGINEERING <span className="text-[var(--accent-strong)]">BLOG.</span>
                </h3>
              </div>

              <a
                href="./blog/"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#09090b] text-white font-mono-tech text-xs font-bold hover:bg-[var(--accent-strong)] transition-colors"
              >
                <span>ALL POSTS</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {posts.map((note) => (
                <article key={note.id} className="studio-card-light overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#09090b] text-white font-mono-tech text-[10px]">
                      <span>{note.date}</span>
                      <span className="text-[var(--accent-bright)]">{note.category}</span>
                    </div>

                    <img src={"./"+note.image} loading="lazy" alt="" className="w-full h-auto" />
                    <div className="p-6">
                      <h4 className="font-display font-extrabold text-lg uppercase tracking-tight text-[#09090b] mb-2.5 leading-snug">
                        {note.title}
                      </h4>
                      <p className="text-sm text-[var(--muted-light)] leading-relaxed m-0">{note.excerpt}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <a href={"./blog/" + note.id + "/"}
                      className="w-full py-3 px-4 rounded-xl border border-zinc-300 bg-[var(--bg-cream)] text-[#09090b] font-mono-tech text-xs font-bold flex items-center justify-between hover:bg-[var(--accent-strong)] hover:text-white hover:border-[var(--accent-strong)] transition-colors cursor-pointer"
                    >
                      <span>READ ARTICLE</span>
                      <PixelArrow className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* [12] DOWNLOAD & WORKFLOW PILOT FORM */}
      <section
        id="download"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/[0.08]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionLabel index="11">
                WINDOWS x64 / {release.tag}{release.codename ? ` — ${release.codename.toUpperCase()}` : ''}
              </SectionLabel>
              <h2 className="kyma-h2 text-white">
                TRY INDRA ON <span className="text-[var(--accent-bright)]">WINDOWS.</span>
              </h2>
              <p className="text-base text-[var(--muted-dark)] leading-relaxed">
                Verify <strong className="text-white">SHA256SUMS.txt</strong> before running the {release.tag} {release.isPrerelease ? 'unsigned candidate' : ''} installer.
              </p>

              <FullWidthCta
                href={release.installer?.url || release.releaseUrl}
                target="_blank"
                rel="noreferrer"
                prefix="EXE"
              >
                {release.installer
                  ? `Download ${release.tag}${release.codename ? ` · ${release.codename}` : ''}${formatReleaseSize(release.installer.size) ? ` (${formatReleaseSize(release.installer.size)})` : ''}`
                  : `Windows release ${release.tag} & checksums`}
              </FullWidthCta>

              {(release.portable || release.vsix) && (
                <div className="flex flex-wrap gap-2 font-mono-tech text-xs">
                  {release.portable && (
                    <a
                      href={release.portable.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-dark)] border border-white/10 text-white hover:border-[var(--accent-bright)] transition-colors"
                    >
                      <span>Portable ZIP{formatReleaseSize(release.portable.size) ? ` (${formatReleaseSize(release.portable.size)})` : ''}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-bright)]" />
                    </a>
                  )}
                  {release.vsix && (
                    <a
                      href={release.vsix.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-dark)] border border-white/10 text-white hover:border-[var(--accent-bright)] transition-colors"
                    >
                      <span>VS Code Extension (.vsix)</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-bright)]" />
                    </a>
                  )}
                  <a
                    href={release.releaseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-dark)] border border-white/10 text-[var(--muted-dark)] hover:text-white hover:border-white/30 transition-colors"
                  >
                    <span>Release notes</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <ol className="space-y-2.5 pt-2 list-none p-0">
                {[
                  ['01', 'Install & verify SHA256SUMS.txt', LINKS.guide],
                  ['02', 'Connect a local model or cloud API', LINKS.localModels],
                  ['03', 'Explore Nexus & Proof', LINKS.nexus],
                ].map(([num, label, url]) => (
                  <li key={num}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between py-3 px-4 rounded-xl bg-[var(--surface-dark)] border border-white/10 hover:border-[var(--accent-bright)] transition-colors font-mono-tech text-xs"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[var(--accent-bright)] font-bold">{num}</span>
                        <span className="text-white">{label}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--accent-bright)] shrink-0" />
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* [13] CLEAN PORCELAIN EDITORIAL FOOTER */}
      <footer className="arch-grid bg-[var(--bg-cream)] text-[var(--ink-dark)] pt-16 pb-8 px-[var(--pad)]">
        <div className="max-w-[1380px] mx-auto relative z-10">
          <div className="grid md:grid-cols-12 gap-10 pb-14 border-b border-zinc-200">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <IndraLogoMark className="w-7 h-7 text-[var(--accent-strong)]" />
                <span className="font-display font-extrabold text-xl uppercase tracking-tight text-[#09090b]">
                  {BRAND.fullName}
                </span>
              </div>
              <p className="text-sm text-[var(--muted-light)] leading-relaxed max-w-sm">
                {release.tag}{release.codename ? ` (${release.codename})` : ''} · MIT open source · Windows x64<br />
                SPIT Mumbai · Mihir Khatri, Kaivalya Sonawane &amp; Divya Pandey
              </p>
              <p className="text-sm text-[var(--muted-light)] leading-relaxed max-w-sm">
                <a className="underline" href="#pilot-form" onClick={() => window.dispatchEvent(new Event('indra:design-partner'))}>Join as a Corporate Harness design partner.</a>
              </p>
              <p className="text-xs text-[var(--muted-light)] leading-relaxed max-w-sm">
                Hosted APIs receive the context you send. Choose local inference to keep prompts on your machine.
              </p>
              <div className="font-mono-tech text-xs space-y-1">
                <div>
                  <a href={`mailto:${BRAND.founder.email}`} className="text-[#09090b] underline underline-offset-4 hover:text-[var(--accent-strong)]">
                    {BRAND.founder.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="font-mono-tech text-[11px] text-[var(--accent-strong)] mb-3">NAVIGATION</div>
              <ul className="space-y-2 list-none p-0 m-0 font-mono-tech text-xs">
                <li><a href="#pilot-form" className="hover:text-[var(--accent-strong)]">Contact us</a></li>
                {NAV_SECTIONS.slice(0, 6).map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="hover:text-[var(--accent-strong)] transition-colors">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <div className="font-mono-tech text-[11px] text-[var(--accent-strong)] mb-3">REPOSITORY</div>
              <ul className="space-y-2 list-none p-0 m-0 font-mono-tech text-xs">
                <li><a href={BRAND.repo} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">GitHub ↗</a></li>
                <li><a href={BRAND.handbookUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">Handbook ↗</a></li>
                <li><a href={release.releaseUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">Release {release.tag} ↗</a></li>
                <li><a href={release.sha256Url} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">SHA256SUMS ↗</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <div className="font-mono-tech text-[11px] text-[var(--accent-strong)] mb-3">TRANSPARENCY</div>
              <ul className="space-y-2 list-none p-0 m-0 font-mono-tech text-xs">
                <li><a href={LINKS.security} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">Security Policy ↗</a></li>
                <li><a href={LINKS.notice} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">Notices ↗</a></li>
                <li><a href={LINKS.hackathon} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">History ↗</a></li>
              </ul>
            </div>
          </div>

          <div className="py-8 border-b border-zinc-200 overflow-hidden select-none" aria-hidden="true">
            <div className="font-display font-extrabold text-[19vw] lg:text-[15.5vw] leading-[0.82] tracking-[-0.06em] uppercase text-[#09090b] text-center [mask-image:linear-gradient(to_top,rgba(0,0,0,0.22)_4%,transparent_98%)]">
              INDRA
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[var(--muted-light)]">
            <span>
              © 2026 INDRA BY ORIGO LABS · MIHIR KHATRI, KAIVALYA SONAWANE &amp; DIVYA PANDEY · MIT LICENSED
            </span>
            <BackToTop />
          </div>
          <p className="pt-3 text-[11px] text-[var(--muted-light)] leading-relaxed max-w-4xl m-0">
            © 2025 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered trademarks of NVIDIA Corporation in the U.S. and other countries.
          </p>
        </div>
      </footer>
    </>
  )
}
