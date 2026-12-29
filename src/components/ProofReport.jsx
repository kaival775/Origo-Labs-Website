import React from 'react'
import { ArrowUpRight, CheckCircle2, Play } from 'lucide-react'
import { BRAND } from '../data/indraData'
import { SectionLabel } from './Primitives'

const FINANCE_COMPARISON = [
  ['Where client data goes', 'Uploaded to foreign AI tools', 'Your private cloud in Mumbai or office PC / Mac mini'],
  ['Accuracy on numbers', 'AI guesswork can misread totals', 'Rule-based math checks every balance to the rupee'],
  ['Bank statements', 'Typed manually line by line', 'Reads HDFC, ICICI, SBI & 25+ Indian PDF formats'],
  ['GST & ITC checks', 'Last-minute 10th–14th filing crunch', 'Flags GSTR-2B/IMS mismatches & Rule 88D (DRC-01C)'],
  ['TDS rates', 'Checked manually in spreadsheets', 'Updated Tax Year 2026-27 TDS rules built in'],
  ['Accounting software', 'Slow manual data entry', 'Clean exports ready for Tally Prime & Zoho Books'],
  ['Audit trail', 'Unverified chat or Excel history', 'Tamper-proof signed logs (DPDP & MCA Rule 11(g))'],
  ['Running cost', 'Unpredictable per-use AI bills', 'Under ₹3,500/mo cloud cost per 100 SMEs'],
]

export function ProofStrip() {
  return (
    <a href="#recorded-run" className="proof-strip" aria-label="Explore Indra Finance OS impact and compliance features">
      {[
        ['60%–75%', 'Less recon time'],
        ['< ₹3,500/mo', 'Cloud cost · 100 SMEs'],
        ['1,000+', 'Hugging Face downloads'],
        ['Audit-ready', 'DPDP & MCA Rule 11(g)'],
      ].map(([value, label]) => (
        <span key={label}><strong>{value}</strong>{label}</span>
      ))}
      <ArrowUpRight aria-hidden="true" />
    </a>
  )
}

export function ProofReport() {
  return (
    <section id="recorded-run" className="arch-grid arch-section bg-[var(--bg-dark)] text-white py-20 sm:py-28 border-b border-white/10">
      <div className="max-w-[1380px] mx-auto">
        <SectionLabel index="06">Impact &amp; comparison</SectionLabel>
        <h2 className="kyma-h2 mt-6">Built for Indian <span className="text-[var(--accent-bright)]">compliance.</span></h2>
        <p className="proof-context">What a typical 100-SME practice gets from day one — designed around real Indian bookkeeping, GST, and TDS deadlines.</p>
        <div className="proof-grid">
          <article className="scroll-panel">
            <small>Time saved · Pilot target</small>
            <h3>60%–75%</h3>
            <p>Fewer monthly reconciliation hours across bank statements, GST matching, and voucher entry.</p>
            <dl>
              {[
                ['Bank formats', '25+ (HDFC, ICICI, SBI)'],
                ['GST matching', 'GSTR-2B & IMS'],
                ['TDS engine', 'Tax Year 2026-27 rules'],
                ['Exports', 'Tally Prime & Zoho Books'],
              ].map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </article>
          <article className="scroll-panel">
            <small>Low running cost &amp; traction</small>
            <h3>&lt; ₹3,500/mo</h3>
            <p>Pay-as-you-use Mumbai cloud cost per 100 SMEs — or zero cloud bill on an office PC / Mac mini.</p>
            <dl>
              {[
                ['Model downloads', '1,000+ on Hugging Face'],
                ['Starting plan', '₹15,000 / month'],
                ['100-SME pilot', '₹25,000 / mo (30 days)'],
                ['NVIDIA', 'Inception program member'],
              ].map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </article>
          <article className="scroll-panel">
            <small>Privacy &amp; statutory compliance</small>
            <h3>Zero leaks</h3>
            <p>Client statements, GST JSONs, and ledgers stay inside your private cloud or office computer — never sent to foreign AI tools.</p>
            <dl>
              {[
                ['Data law', 'DPDP Act ready'],
                ['Audit trail', 'MCA Rule 11(g) ready'],
                ['Signed logs', 'Tamper-proof (Ed25519)'],
                ['Staff access', 'Per-client permissions'],
              ].map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </article>
        </div>

        <div className="proof-notes">
          <div className="scroll-panel">
            <h3>Every number checked before export</h3>
            <p>Debits and credits must balance, GST and TDS rules run cleanly, and every action is logged with a tamper-proof signature before files are imported into your accounting software.</p>
            <a href="./indra-v2-demo.mp4" target="_blank" rel="noreferrer"><Play size={16} /> Watch platform walkthrough</a>
            <a href="#download">Book a live demo on your files <ArrowUpRight size={16} /></a>
          </div>
          <div className="scroll-panel space-y-3">
            {[
              ['No foreign AI uploads', 'Sensitive client statements stay inside your own Mumbai cloud account or office computer.'],
              ['Built for the 10th–14th GST crunch', 'Compares GSTR-2B & IMS filings, flags Rule 88D (DRC-01C) credit risks, missed LUTs, and wrong tax slabs.'],
              ['Less burnout for junior staff', 'Frees up operators stretched across 25–30 SME clients each so your team can take on more clients comfortably.'],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-xl border border-white/10 bg-[#09090d] p-4 flex gap-3 items-start">
                <CheckCircle2 className="w-4 h-4 text-[var(--signal)] shrink-0 mt-1" />
                <div>
                  <strong className="block text-sm text-white">{title}</strong>
                  <span className="text-xs text-[var(--muted-dark)] leading-relaxed">{desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="proof-title scroll-panel">Generic AI tools vs. Indra Finance OS</h3>
        <p className="proof-context">Why CA firms avoid pasting client ledgers into public AI chats or doing everything manually in spreadsheets.</p>
        <table className="proof-compare">
          <thead><tr><th>What matters</th><th>Public AI / Manual spreadsheets</th><th>Indra Finance OS</th></tr></thead>
          <tbody>{FINANCE_COMPARISON.map(([name, other, indra], index) => (
            <tr style={{ "--row": index }} className="scroll-panel" key={name}><th scope="row">{name}</th><td>{other}</td><td>{indra}</td></tr>
          ))}</tbody>
        </table>

        <div className="proof-editions">
          <article className="scroll-panel">
            <small>For CA firms &amp; finance teams · From ₹15,000 / month</small>
            <h3>Indra Finance OS</h3>
            <p>Start with a 30-day 100-SME pilot at <strong>₹25,000/month</strong>, or mid-size CA firm plans from <strong>₹15,000/month</strong>. Runs in your own Mumbai cloud (under ₹3,500/month per 100 SMEs) or on an office PC / Mac mini.</p>
            <p>Covers 25+ bank statement formats, GST (GSTR-2B / IMS &amp; Rule 88D), Tax Year 2026-27 TDS rules, Tally Prime XML &amp; Zoho Books-ready exports, staff permissions, and signed audit logs.</p>
            <a href="#download">Book a live demo <ArrowUpRight size={16} /></a>
          </article>
          <article className="scroll-panel">
            <small>Open foundation · 1,000+ Hugging Face downloads</small>
            <h3>Open-Weights Core</h3>
            <p><strong>Transparent &amp; self-hosted</strong> Powered by Origo Labs’ open-weights AI research so you are never locked into a foreign AI vendor.</p>
            <p><strong>Hands-on setup included</strong> Our founders help size your office computer or private Mumbai cloud account and run your first live batch together.</p>
            <a href={BRAND.repo} target="_blank" rel="noreferrer">View public code <ArrowUpRight size={16} /></a>
          </article>
        </div>
      </div>
    </section>
  )
}
