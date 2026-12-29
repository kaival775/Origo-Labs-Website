import React, { useState } from 'react'
import { ArrowUpRight, FileText, FileLock2, FileX2 } from 'lucide-react'
import { BRAND } from '../data/indraData'

const access = [
  { label:'Full access', icon:FileText, title:'Partner & senior reviewer', detail:'Can view the full client bank statement, GST filings, supporting bills, and export history.' },
  { label:'Summary only', icon:FileLock2, title:'Junior staff or reviewer view', detail:'Shows totals, file names, and verification status — while keeping raw sensitive client documents hidden.' },
  { label:'No access', icon:FileX2, title:'Strictly separated client folders', detail:'Other clients’ statements are completely blocked. One SME’s records never mix with another’s.' },
]

export function ContinuityPanel() {
  const [tier, setTier] = useState(1)
  const { icon:Icon, title, detail } = access[tier]
  return (
    <section id="continuity" aria-labelledby="continuity-title" className="mt-16 border-t border-white/10 pt-12">
      <p className="font-mono-tech text-xs text-[var(--accent-bright)]">CLIENT PRIVACY · STAFF ACCESS CONTROLS</p>
      <h2 id="continuity-title" className="kyma-h2 mt-5">Keep every client separate.<br/><span className="text-[var(--accent-bright)]">Prove every change.</span></h2>
      <div className="grid lg:grid-cols-2 gap-6 mt-9">
        <div className="scroll-panel flex flex-col gap-7 justify-center lg:pr-10">
          {[
            ['Separate folders for every SME', 'Give junior staff access only to the clients assigned to them — never another client’s bank PDFs or GST filings.'],
            ['Pick up month-end work anytime', 'Pause and resume reconciliation cleanly without losing matched entries, flagged mismatches, or pending approvals.'],
            ['Audit-ready by default', 'Every export and rule check creates a tamper-proof digital record inside your private Mumbai cloud or office PC.'],
          ].map(([heading, text],i) => <div key={heading} className="flex gap-4">
            <span className="font-mono-tech text-xs text-[var(--accent-bright)] pt-1.5">0{i+1}</span>
            <div><h3 className="font-display text-xl font-bold">{heading}</h3>
            <p className="text-sm leading-relaxed text-[var(--muted-dark)] mt-2">{text}</p></div>
          </div>)}
          <div className="flex gap-4 flex-wrap text-sm text-[var(--accent-bright)]">
          <a className="hover:underline" href="#download">Book a live demo ↗</a>
          </div>
        </div>
        <div className="studio-card p-5 sm:p-8">
          <small className="font-mono-tech text-[var(--accent-bright)]">TRY ACCESS LEVELS</small>
          <h3 className="font-display text-2xl font-bold mt-4">Who can view a client file?</h3>
          <p className="mt-2 text-sm text-[var(--muted-dark)]">Click a staff role below to see how Indra protects sensitive client documents.</p>
          <div role="group" aria-label="Preview staff access level" className="flex gap-2 flex-wrap my-6">
            {access.map(({label}, i) => <button type="button" key={label} aria-pressed={i===tier} onClick={()=>setTier(i)}
              className="rounded-full border border-white/20 px-3.5 py-2 text-sm transition-colors hover:border-[var(--accent-bright)] aria-pressed:bg-[var(--accent-bright)] aria-pressed:text-black cursor-pointer">{label}</button>)}
          </div>
          <div aria-live="polite" aria-atomic="true" className="rounded-2xl border border-white/10 bg-[#09090b] p-5 min-h-44">
            <div key={tier} className="motion-safe:animate-[context-in_.32s_ease-out]">
              <Icon aria-hidden="true" className="text-[var(--accent-bright)] mb-3"/>
              <h4 className="font-bold">{title}</h4>
              <p className="text-sm mt-2 leading-relaxed text-[var(--muted-dark)]">{detail}</p>
            </div>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-[var(--muted-dark)]">Set up simply per client folder. Any unassigned staff member is blocked from viewing raw documents by default.</p>
        </div>
      </div>
    </section>
  )
}
