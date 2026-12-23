import { Benchmark } from './Benchmark'
import { scopes, percent, cacheShare } from '../data/benchmark'
import React from 'react'
import { ArrowUpRight, ChevronDown, Play } from 'lucide-react'
import { BRAND, LINKS } from '../data/indraData'
import { useLatestRelease } from '../context/ReleaseContext'
import { comparison, records, snapshot as s } from '../data/proof'
import { SectionLabel } from './Primitives'

const number = n => n.toLocaleString('en-US')
const tokens = ((s.input + s.output) / 1e6).toFixed(2) + 'M'
const cost = '$' + s.spend.toFixed(2)

export function ProofStrip() {
  return (
    <a href="#benchmark" className="proof-strip" aria-label="Explore the Origo Labs 10-task Terminal-Bench comparison">
      {[['Terminal-Bench 2.0', 'Origo Labs · 10-task sample'], [percent(scopes[0])+' vs '+percent(scopes[0],'baseline'), 'Solved · Indra vs baseline'], [cacheShare, 'Prompt tokens cached'], ['$0', 'Model fees · Free routing']].map(([value, label]) => (
        <span key={label}><strong>{value}</strong>{label}</span>
      ))}
      <ArrowUpRight aria-hidden="true" />
    </a>
  )
}

function Meter({ label, value, max, unit = '' }) {
  return (
    <div className="proof-meter">
      <span>{label}</span><strong>{value}{unit}</strong>
      <div aria-hidden="true"><i style={{ width: (100 * value / max) + '%' }} /></div>
    </div>
  )
}

export function ProofReport() {
  const release = useLatestRelease()
  return (
    <section id="recorded-run" className="arch-grid arch-section bg-[var(--bg-dark)] text-white py-20 sm:py-28 border-b border-white/10">
      <div className="max-w-[1380px] mx-auto">
        <SectionLabel index="06">Performance &amp; proof</SectionLabel>
        <Benchmark />
        <h2 className="kyma-h2 mt-6">Performance <span className="text-[var(--accent-bright)]">snapshot.</span></h2>
        <p className="proof-context">Origo Labs reported these measurements across several runs and test suites. Timing and costs depend on the hardware, provider and workload.</p>
        <div className="proof-grid">
          <article className="scroll-panel">
            <small>Latency · EVIDENCE.md</small>
            <h3>80–90 ms</h3>
            <p>Local tool dispatch · 0.08–0.09s</p>
            <Meter label="Local dispatch · upper end" value={s.dispatch[1]} max={s.cloud} unit=" ms" />
            <Meter label="Cloud round trip" value={s.cloud} max={s.cloud} unit=" ms" />
            <p>The 0.54s OpenRouter probe included 48 ms for DNS and 124 ms to connect. That’s 6× the 90 ms dispatch time. The probes measure different operations.</p>
            <p>FastAPI on Workstation v1.7.2 served a local HTTP 200 response in about 4 ms.</p>
          </article>
          <article className="scroll-panel">
            <small>Cloud spend · Separate usage log</small>
            <h3>{cost}</h3>
            <p>{tokens} tokens across {s.models} routed models</p>
            <dl>
              {[['Input tokens', number(s.input)], ['Output tokens', number(s.output)], ['Sessions', s.sessions], ['Messages', s.messages], ['Usage records', s.rows]].map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <p>This is the total logged spend. Your cost depends on model pricing and usage.</p>
          </article>
          <article className="scroll-panel">
            <small>Source tests · Dec 12, 2026</small>
            <h3>{s.passed} passed</h3>
            <p>{s.skipped} skipped out of {s.passed + s.skipped} targeted tests</p>
            <a className="inline-flex gap-1 items-center text-sm text-[var(--accent-bright)] mt-3" href={BRAND.repo + "/blob/2089c531788af07728f46d8a34771fe5abed732a/EVIDENCE.md"}>View test output <ArrowUpRight size={14}/></a>
            <h4 className="mt-6 font-semibold">Most used tools · state.db</h4>
            {s.tools.map(([tool, count]) => <Meter key={tool} label={tool} value={count} max={s.tools[0][1]} />)}
          </article>
        </div>
        <div className="proof-notes">
          <div className="scroll-panel">
            <h3>The self-healing harness</h3>
            <p>See how Indra stops broken tool loops, recovers a partial write and rejects changes that fail its checks.</p>
            <a href="./indra-v2-demo.mp4" target="_blank" rel="noreferrer"><Play size={16} /> Watch the 5-minute demo</a>
            <a href={BRAND.repo} target="_blank" rel="noreferrer">Explore the source <ArrowUpRight size={16} /></a>
          </div>
          <div>
            {records.map(({ title, source, items }) => (
              <details className="scroll-panel" key={title}>
                <summary><span>{title}<small>{source}</small></span><ChevronDown size={18} /></summary>
                {items.map(([name, text]) => <p key={name}><strong>{name}</strong> {text}</p>)}
              </details>
            ))}
          </div>
        </div>
        <h3 className="proof-title scroll-panel">Cloud coding CLIs and Indra</h3>
        <p className="proof-context">A typical cloud-only workflow compared with Indra’s local-first approach. Individual CLI features vary.</p>
        <table className="proof-compare">
          <thead><tr><th>Capability</th><th>Cloud-only CLI</th><th>Indra harness</th></tr></thead>
          <tbody>{comparison.map(([name, cloud, local], index) => (
            <tr style={{ "--row": index }} className="scroll-panel" key={name}><th scope="row">{name}</th><td>{cloud}</td><td>{local}</td></tr>
          ))}</tbody>
        </table>
        <div className="proof-editions">
          <article className="scroll-panel">
            <small>Available · MIT · {release.tag}{release.codename ? ` · ${release.codename}` : ''}</small>
            <h3>Local Workstation</h3>
            <p>Free for Windows x64. Run local models (llama.cpp, Ollama, vLLM, K2-Horizon-3.7B v2) or cloud APIs with VS Code Companion, Docker Sandbox, 27 bundled skills, Automations, Event Hooks, and 95 MCP tool connectors.</p>
            <p>v2.0.0-setu includes Nexus &amp; Proof, Peers federation, Ed25519 + SHA-256 audit logs, Dual RBAC, Ask / Allow / Turbo modes, multi-language UI, Dark &amp; Light themes, and channels (Telegram, Discord, Slack, WhatsApp, Signal, Email, Teams, Google Chat).</p>
            <a href="#download">Get Indra <ArrowUpRight size={16} /></a>
          </article>
          <article className="scroll-panel">
            <small>Planned · Commercial tier</small>
            <h3>Corporate Harness</h3>
            <p><strong>Organization controls</strong> A central organization registry, managed roles across workstations and cross-client approvals.</p>
            <p><strong>Managed plugins</strong> MCP and Docker bridges for ERP, Tally, SQL and Jira.</p>
            <p><strong>Policy tools</strong> Organization-tuned local Qwen models, policy routing, local PII redaction, prompt-injection quarantine and checks for suspicious emails and deepfakes.</p>
            <a href="#pilot-form" onClick={() => window.dispatchEvent(new Event('indra:design-partner'))}>Become a design partner <ArrowUpRight size={16} /></a>
          </article>
        </div>
      </div>
    </section>
  )
}
