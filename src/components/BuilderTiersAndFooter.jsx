import React, { useState } from 'react'
import { ArrowUpRight, Check, Mail, MessageSquare, Terminal, Copy } from 'lucide-react'
import {
  BRAND,
  DEPLOYMENT_TIERS,
  ENGINEERING_NOTES,
  LINKS,
  NAV_SECTIONS,
  QUESTIONS,
  SOUL_CHARTER,
} from '../data/indraData'
import {
  FullWidthCta,
  IndraLogoMark,
  PixelArrow,
  ScrambleText,
  SectionLabel,
} from './Primitives'

export function BuilderTiersAndFooter({ onOpenNote }) {
  const [tierMode, setTierMode] = useState('openSource')
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    org: '',
    mode: 'Local Ollama / llama.cpp',
    goal: '',
    accepted: false,
  })
  const [briefSubmitted, setBriefSubmitted] = useState(false)
  const [copiedBrief, setCopiedBrief] = useState(false)

  const activeTiers = DEPLOYMENT_TIERS[tierMode]

  const pilotBriefText = [
    `Indra by Origo Labs — Pilot Inquiry (Mihir Khatri, Kaivalya Sonawane & Divya Pandey)`,
    `Name: ${formState.name || '(not provided)'}`,
    `Email: ${formState.email || '(not provided)'}`,
    `Org: ${formState.org || '(not provided)'}`,
    `Mode: ${formState.mode}`,
    `Goal: ${formState.goal || '(not provided)'}`,
  ].join('\n')

  const mailtoHref = `mailto:${BRAND.founder.email}?subject=${encodeURIComponent(
    `Indra workflow inquiry — ${formState.org || formState.name || 'Origo Labs'}`
  )}&body=${encodeURIComponent(pilotBriefText)}`

  const handleBriefSubmit = (e) => {
    e.preventDefault()
    setBriefSubmitted(true)
  }

  const copyBrief = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(pilotBriefText).catch(() => {})
    }
    setCopiedBrief(true)
    window.setTimeout(() => setCopiedBrief(false), 2000)
  }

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
                <SectionLabel index="09" light>
                  THE FOUNDERS
                </SectionLabel>
              </div>
              <h2 className="kyma-h2 text-[#09090b] m-0">
                BUILT BY <span className="text-[var(--accent-strong)]">ORIGO LABS.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--muted-light)] font-medium m-0">
              Speak directly with the engineering and operations co-founders behind Indra.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {BRAND.team.map((member) => (
              <div key={member.id} className="studio-card-light overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#09090b] text-white font-mono-tech text-[11px] border-b-2 border-[var(--accent)]">
                    <span>{member.id}</span>
                    <span className="text-[var(--accent-bright)]">{member.location}</span>
                  </div>

                  <div className="p-6 flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#09090b] text-[var(--accent-bright)] border border-zinc-800 flex items-center justify-center font-display font-extrabold text-xl shrink-0">
                      {member.monogram}
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-xl uppercase tracking-tight text-[#09090b] m-0">
                        {member.name}
                      </h3>
                      <div className="font-mono-tech text-[10px] font-bold text-white bg-[var(--accent-strong)] inline-block px-2.5 py-0.5 rounded-full mt-1.5">
                        {member.role}
                      </div>
                    </div>
                  </div>

                  <p className="px-6 pb-6 text-sm text-[var(--muted-light)] m-0 leading-relaxed">
                    {member.focus}
                  </p>
                </div>

                <div className="grid grid-cols-4 border-t border-zinc-200 font-mono-tech text-[10px]">
                  {member.links.map((lnk, idx) => (
                    <a
                      key={lnk.label}
                      href={lnk.href}
                      target={lnk.href.startsWith('#') ? undefined : '_blank'}
                      rel={lnk.href.startsWith('#') ? undefined : 'noreferrer'}
                      className={`py-3 text-center font-bold text-zinc-700 hover:bg-[var(--accent-strong)] hover:text-white transition-colors ${
                        idx < 3 ? 'border-r border-zinc-200' : ''
                      }`}
                    >
                      {lnk.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {SOUL_CHARTER.map((rule) => (
              <div key={rule.code} className="p-5 studio-card-light">
                <span className="font-mono-tech text-[10px] bg-[var(--accent-strong)] text-white px-2.5 py-0.5 rounded-full font-bold">
                  [{rule.code}] CHARTER
                </span>
                <h4 className="font-display font-extrabold text-sm uppercase text-[#09090b] mt-2.5 mb-1">
                  {rule.title}
                </h4>
                <p className="text-xs text-[var(--muted-light)] m-0 leading-relaxed">{rule.body}</p>
              </div>
            ))}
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
                <SectionLabel index="10">ACCESS &amp; PILOTS</SectionLabel>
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
                className={`flex flex-col justify-between p-6 sm:p-8 rounded-2xl border ${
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
                <SectionLabel index="11" light>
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
                  RELEASE &amp; <span className="text-[var(--accent-strong)]">AUDIT BRIEFS.</span>
                </h3>
              </div>

              <a
                href={BRAND.handbookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#09090b] text-white font-mono-tech text-xs font-bold hover:bg-[var(--accent-strong)] transition-colors"
              >
                <span>HANDBOOK</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {ENGINEERING_NOTES.map((note) => (
                <article key={note.id} className="studio-card-light overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#09090b] text-white font-mono-tech text-[10px]">
                      <span>{note.date}</span>
                      <span className="text-[var(--accent-bright)]">{note.category}</span>
                    </div>

                    <div className="h-24 bg-[#121218] relative overflow-hidden border-b border-zinc-200 p-4 flex items-end justify-between">
                      <div className="absolute inset-0 opacity-30 bg-hatch-dark pointer-events-none" aria-hidden="true" />
                      <Terminal className="w-6 h-6 text-[var(--accent-bright)] relative z-10" />
                      <span className="font-mono-tech text-[10px] text-[var(--muted-dark)] relative z-10 truncate max-w-[75%]">
                        {note.author}
                      </span>
                    </div>

                    <div className="p-6">
                      <h4 className="font-display font-extrabold text-lg uppercase tracking-tight text-[#09090b] mb-2.5 leading-snug">
                        {note.title}
                      </h4>
                      <p className="text-sm text-[var(--muted-light)] leading-relaxed m-0">{note.excerpt}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onOpenNote(note)}
                      className="w-full py-3 px-4 rounded-xl border border-zinc-300 bg-[var(--bg-cream)] text-[#09090b] font-mono-tech text-xs font-bold flex items-center justify-between hover:bg-[var(--accent-strong)] hover:text-white hover:border-[var(--accent-strong)] transition-colors cursor-pointer"
                    >
                      <span>READ BRIEF</span>
                      <PixelArrow className="w-4 h-4" />
                    </button>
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
              <SectionLabel index="12">WINDOWS x64 / {BRAND.tag}</SectionLabel>
              <h2 className="kyma-h2 text-white">
                TRY INDRA ON <span className="text-[var(--accent-bright)]">WINDOWS.</span>
              </h2>
              <p className="text-base text-[var(--muted-dark)] leading-relaxed">
                Verify <strong className="text-white">SHA256SUMS.txt</strong> before running the unsigned RC.1 installer.
              </p>

              <FullWidthCta href={LINKS.release} target="_blank" rel="noreferrer" prefix="EXE">
                Windows release & checksums
              </FullWidthCta>

              <ol className="space-y-2.5 pt-2 list-none p-0">
                {[
                  ['01', 'Install & verify SHA256SUMS.txt', `${LINKS.guide}installation.md`],
                  ['02', 'Connect Ollama, vLLM, or Baseten', `${LINKS.guide}providers.md`],
                  ['03', 'Run Atlas Checkout walkthrough', `${LINKS.guide}judges.md`],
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

            <div id="pilot-form" className="lg:col-span-7 studio-card p-6 sm:p-8">
              <div className="pb-4 mb-6 border-b border-white/10">
                <div className="font-mono-tech text-xs text-[var(--accent-bright)]">[START A WORKFLOW PILOT]</div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl uppercase text-white mt-1 mb-0">
                  BRIEF FOR MIHIR, KAIVALYA &amp; DIVYA
                </h3>
              </div>

              <form onSubmit={handleBriefSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-mono-tech text-[10px] text-[var(--muted-dark)] block mb-1.5">NAME *</span>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      placeholder="Your name"
                      className="w-full px-3.5 py-3 rounded-xl bg-[#09090d] border border-white/15 text-white text-sm placeholder:text-white/30 focus:border-[var(--accent-bright)] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono-tech text-[10px] text-[var(--muted-dark)] block mb-1.5">EMAIL *</span>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      placeholder="you@team.com"
                      className="w-full px-3.5 py-3 rounded-xl bg-[#09090d] border border-white/15 text-white text-sm placeholder:text-white/30 focus:border-[var(--accent-bright)] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono-tech text-[10px] text-[var(--muted-dark)] block mb-1.5">ORGANIZATION</span>
                  <input
                    type="text"
                    value={formState.org}
                    onChange={(e) => setFormState((s) => ({ ...s, org: e.target.value }))}
                    placeholder="Team or repository"
                    className="w-full px-3.5 py-3 rounded-xl bg-[#09090d] border border-white/15 text-white text-sm placeholder:text-white/30 focus:border-[var(--accent-bright)] focus:outline-none"
                  />
                </label>

                <div className="grid sm:grid-cols-3 gap-2">
                  {['Local Ollama / llama.cpp', 'Ed25519 Signed vLLM', 'Hosted API'].map((modeOption) => (
                    <button
                      key={modeOption}
                      type="button"
                      onClick={() => setFormState((s) => ({ ...s, mode: modeOption }))}
                      className={`px-3 py-2.5 rounded-xl text-left font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                        formState.mode === modeOption
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-bold'
                          : 'bg-[#09090d] text-[var(--muted-dark)] border-white/15 hover:text-white'
                      }`}
                    >
                      {modeOption}
                    </button>
                  ))}
                </div>

                <label className="block">
                  <span className="font-mono-tech text-[10px] text-[var(--muted-dark)] block mb-1.5">WORKFLOW GOAL *</span>
                  <textarea
                    required
                    rows={3}
                    value={formState.goal}
                    onChange={(e) => setFormState((s) => ({ ...s, goal: e.target.value }))}
                    placeholder="Describe the task and verification boundary..."
                    className="w-full px-3.5 py-3 rounded-xl bg-[#09090d] border border-white/15 text-white text-sm placeholder:text-white/30 focus:border-[var(--accent-bright)] focus:outline-none resize-y"
                  />
                </label>

                <label className="flex items-start gap-2.5 text-xs text-[var(--muted-dark)] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formState.accepted}
                    onChange={(e) => setFormState((s) => ({ ...s, accepted: e.target.checked }))}
                    className="mt-0.5 accent-[var(--accent)]"
                  />
                  <span>Generate a local brief to email or message directly (no hidden tracking).</span>
                </label>

                <button type="submit" className="kyma-cta group w-full">
                  <span>PREPARE PILOT BRIEF</span>
                  <span className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--accent)] text-white">
                    <PixelArrow className="w-4 h-4" />
                  </span>
                </button>
              </form>

              {briefSubmitted && (
                <div className="mt-5 p-4 rounded-xl bg-[#09090d] border border-[var(--accent)] flex flex-wrap gap-2.5">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)] text-white font-mono-tech text-xs font-bold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>OPEN EMAIL</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 text-white font-mono-tech text-xs hover:border-[var(--accent-bright)] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedBrief ? 'COPIED' : 'COPY BRIEF'}</span>
                  </button>
                  <a
                    href={BRAND.founder.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 text-white font-mono-tech text-xs hover:border-[var(--accent-bright)]"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WHATSAPP</span>
                  </a>
                </div>
              )}
            </div>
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
                Local-first AI workstation for Windows x64 by Mihir Khatri, Kaivalya Sonawane &amp; Divya Pandey.
              </p>
              <div className="font-mono-tech text-xs space-y-1">
                <div>
                  <a href={`mailto:${BRAND.founder.email}`} className="text-[#09090b] underline underline-offset-4 hover:text-[var(--accent-strong)]">
                    {BRAND.founder.email}
                  </a>
                </div>
                <div className="text-[var(--muted-light)]">{BRAND.founder.phone} · India</div>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="font-mono-tech text-[11px] text-[var(--accent-strong)] mb-3">[NAVIGATION]</div>
              <ul className="space-y-2 list-none p-0 m-0 font-mono-tech text-xs">
                {NAV_SECTIONS.slice(0, 6).map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="hover:text-[var(--accent-strong)] transition-colors">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <div className="font-mono-tech text-[11px] text-[var(--accent-strong)] mb-3">[REPOSITORY]</div>
              <ul className="space-y-2 list-none p-0 m-0 font-mono-tech text-xs">
                <li><a href={BRAND.repo} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">GitHub ↗</a></li>
                <li><a href={BRAND.handbookUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">Handbook ↗</a></li>
                <li><a href={LINKS.release} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">Release {BRAND.tag} ↗</a></li>
                <li><a href={LINKS.sha256} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">SHA256SUMS ↗</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <div className="font-mono-tech text-[11px] text-[var(--accent-strong)] mb-3">[TRANSPARENCY]</div>
              <ul className="space-y-2 list-none p-0 m-0 font-mono-tech text-xs">
                <li><a href={LINKS.security} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">Security Policy ↗</a></li>
                <li><a href={LINKS.limitations} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">Known Limits ↗</a></li>
                <li><a href={LINKS.notice} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">Notices ↗</a></li>
                <li><a href={LINKS.hackathon} target="_blank" rel="noreferrer" className="hover:text-[var(--accent-strong)] transition-colors">History ↗</a></li>
              </ul>
            </div>
          </div>

          <div className="py-8 border-b border-zinc-200 overflow-hidden select-none" aria-hidden="true">
            <div className="font-display font-extrabold text-[19vw] lg:text-[15.5vw] leading-[0.82] tracking-[-0.06em] uppercase text-[#09090b] text-center">
              INDRA
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[var(--muted-light)]">
            <span>
              © 2026 INDRA BY ORIGO LABS · MIHIR KHATRI, KAIVALYA SONAWANE &amp; DIVYA PANDEY · MIT LICENSED
            </span>
            <a href="#overview" className="text-[var(--accent-strong)] font-bold hover:underline">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
