import React, { useState } from 'react'
import { ArrowUpRight, FileText, FileLock2, FileX2 } from 'lucide-react'
import { BRAND } from '../data/indraData'

const access = [
  { label:'Read', icon:FileText, title:'Source and passage', detail:'A matching document can return a citation and the relevant text.' },
  { label:'Metadata only', icon:FileLock2, title:'Source without the passage', detail:'Execute Without View returns details such as the filename, citation and digest. The passage stays out of the search response.' },
  { label:'Deny', icon:FileX2, title:'Excluded from search', detail:'Indra removes the document from the candidates before ranking. It contributes no citation or passage.' },
]

export function ContinuityPanel() {
  const [tier, setTier] = useState(1)
  const { icon:Icon, title, detail } = access[tier]
  return (
    <section id="continuity" aria-labelledby="continuity-title" className="mt-16 border-t border-white/10 pt-12">
      <p className="font-mono-tech text-xs text-[var(--accent-bright)]">SOURCE UPDATE / PHASES 4A + 4C</p>
      <h2 id="continuity-title" className="kyma-h2 mt-5">Keep the conversation.<br/><span className="text-[var(--accent-bright)]">Control the context.</span></h2>
      <div className="grid lg:grid-cols-2 gap-6 mt-9">
        <div className="scroll-panel flex flex-col gap-7 justify-center lg:pr-10">
          {[
            ['Switch models mid-task', 'Move a conversation between compatible providers. Indra clears model-specific reasoning and repairs incomplete tool exchanges before sending the history on.'],
            ['Resume after a restart', 'Reopen the same saved conversation. If the dashboard sends no history, Indra restores it from local storage.'],
            ['Keep temporary files in one session', 'Documents in a session’s personal_temp folder stay out of other sessions’ search results and answer context.'],
          ].map(([heading, text],i) => <div key={heading} className="flex gap-4">
            <span className="font-mono-tech text-xs text-[var(--accent-bright)] pt-1.5">0{i+1}</span>
            <div><h3 className="font-display text-xl font-bold">{heading}</h3>
            <p className="text-sm leading-relaxed text-[var(--muted-dark)] mt-2">{text}</p></div>
          </div>)}
          <div className="flex gap-4 flex-wrap text-sm text-[var(--accent-bright)]">
          <a className="hover:underline" href="./blog/session-continuity/">Session guide ↗</a>
          <a className="hover:underline" href="./blog/document-access/">Access guide ↗</a>
          <a className="inline-flex items-center gap-2 text-sm text-[var(--accent-bright)] hover:underline" href={BRAND.repo+'/blob/main/CHANGELOG_PHASES_1_4C.md'}>Read the source changelog <ArrowUpRight size={16}/></a>
          </div>
        </div>
        <div className="studio-card p-5 sm:p-8">
          <small className="font-mono-tech text-[var(--accent-bright)]">LOCAL SEARCH / INTERACTIVE PREVIEW</small>
          <h3 className="font-display text-2xl font-bold mt-4">What can a search return?</h3>
          <p className="mt-2 text-sm text-[var(--muted-dark)]">Choose a folder permission to see how the same search changes.</p>
          <div role="group" aria-label="Preview folder permission" className="flex gap-2 flex-wrap my-6">
            {access.map(({label}, i) => <button type="button" key={label} aria-pressed={i===tier} onClick={()=>setTier(i)}
              className="rounded-full border border-white/20 px-3 py-2 text-sm transition-colors hover:border-[var(--accent-bright)] aria-pressed:bg-[var(--accent-bright)] aria-pressed:text-black">{label}</button>)}
          </div>
          <div aria-live="polite" aria-atomic="true" className="rounded-2xl border border-white/10 bg-[#09090b] p-5 min-h-44">
            <div key={tier} className="motion-safe:animate-[context-in_.32s_ease-out]">
              <Icon aria-hidden="true" className="text-[var(--accent-bright)] mb-3"/>
              <h4 className="font-bold">{title}</h4>
              <p className="text-sm mt-2 leading-relaxed text-[var(--muted-dark)]">{detail}</p>
            </div>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-[var(--muted-dark)]">Configure rules through the local /api/rag/acl endpoint. With no rules, ordinary indexed files are readable. Once a rule exists, unlisted paths return metadata only.</p>
        </div>
      </div>
    </section>
  )
}
