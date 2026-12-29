import React, { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Mail, Send } from 'lucide-react'
import { CONTACT_EMAIL } from '../data/indraData'

const endpoint = '/api/contact'
const control = 'mt-2 w-full rounded-xl border border-white/15 bg-[#09090d] px-3.5 py-3 text-base text-white focus:border-[var(--accent-bright)]'

export function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [ackSent, setAckSent] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [note, setNote] = useState('')
  const accepted = status === 'accepted'
  const interest = useRef(null)
  useEffect(() => {
    function choosePartnership() {
      if (interest.current && !interest.current.closest('fieldset').disabled) {
        interest.current.value = '30-day 100-SME pilot (₹25,000/mo)'
      }
    }
    window.addEventListener('indra:design-partner', choosePartnership)
    return () => window.removeEventListener('indra:design-partner', choosePartnership)
  }, [])
  const inFlight = useRef(false)
  const sending = status === 'sending'

  async function submit(event) {
    event.preventDefault()
    if (inFlight.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    if (data.get('_honey')) return
    for (const field of ['name', 'message']) {
      const value = data.get(field).trim()
      if (!value) {
        const input = form.elements.namedItem(field)
        input.setCustomValidity('Please enter more than spaces.')
        input.reportValidity()
        return
      }
      data.set(field, value)
    }
    if (!/^https?:$/.test(location.protocol)) {
      setStatus('offline')
      return
    }
    inFlight.current = true
    setStatus('sending')
    setErrorMsg('')
    const payload = {
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      organization: String(data.get('organization') || ''),
      interest: String(data.get('interest') || 'General inquiry'),
      message: String(data.get('message') || ''),
      _honey: String(data.get('_honey') || ''),
    }
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
        credentials: 'omit',
        redirect: 'follow',
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.ok) {
        setErrorMsg(result.error || '')
        setStatus('error')
        return
      }
      setAckSent(Boolean(result.ackSent))
      setNote(payload.message.slice(0, 96))
      form.reset()
      setStatus('accepted')
    } catch {
      setStatus('error')
    } finally {
      clearTimeout(timeout)
      inFlight.current = false
    }
  }

  return (
    <div id="pilot-form" className="lg:col-span-7 min-w-0 studio-card p-5 sm:p-8">
      <div className="pb-4 mb-6 border-b border-white/10">
        <div className="font-mono-tech text-xs text-[var(--accent-bright)]">ORIGO LABS · INDRA FINANCE OS</div>
        <h3 className="font-display font-extrabold text-2xl uppercase text-white mt-1">Book a live demo</h3>
        <p className="text-sm text-[var(--muted-dark)] mt-2">See Indra run live on real Indian bank PDFs and a GSTR-2B JSON — or request a 30-day 100-SME pilot.</p>
      </div>
      <form action={endpoint} method="post" onSubmit={submit}
        onInput={e => { e.target.setCustomValidity(''); if (accepted) setNote(''); if (!sending) setStatus('idle') }}
        aria-busy={sending} aria-label="Contact Origo Labs">
        <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
        <fieldset disabled={sending} className="space-y-4 text-sm text-white min-w-0">
          <div className="grid sm:grid-cols-2 gap-4">
            <label>Name *
              <input className={control} name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>Email *
              <input className={control} name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
          </div>
          <label className="block">Organization (optional)
            <input className={control} name="organization" autoComplete="organization" maxLength={150} />
          </label>
          <label className="block">Interested in
            <select ref={interest} className={control} name="interest">
              <option>30-day 100-SME pilot (₹25,000/mo)</option>
              <option>Mid-size CA firm plan (from ₹15,000/mo)</option>
              <option>Live demo on Indian bank PDFs &amp; GSTR-2B JSON</option>
              <option>AWS Mumbai private cloud setup</option>
              <option>Local office PC / Mac mini setup</option>
              <option>General inquiry</option>
            </select>
          </label>
          <label className="block">Message *
            <textarea className={control} name="message" required rows={4} maxLength={3000}
              placeholder="Share your SME client count, accounting software (Tally Prime, Zoho Books, etc.), and whether you prefer private cloud or office PC." />
          </label>
          <label className="flex items-start gap-3 text-sm text-zinc-300">
            <input type="checkbox" required className="mt-1 size-4 shrink-0 accent-indigo-500"/>
            <span>I agree to send my details to Origo Labs so the team can reply. Please leave out passwords, API keys and confidential data.</span>
          </label>
          <div className="send-slot" data-state={status}>
            {accepted && note && (
              <div className="send-flight" aria-hidden="true" onAnimationEnd={event => {
                if (event.target === event.currentTarget) setNote('')
              }}>
                <div className="send-sheet">
                  <strong>INDRA / ORIGO LABS</strong>
                  <span>{note}</span>
                </div>
                <i className="plane-wing" /><i className="plane-keel" />
              </div>
            )}
            {accepted ? (
              <div className="send-receipt">
                <CheckCircle2 size={22} aria-hidden="true" />
                <div>
                  <strong>Mail sent to Origo Labs.</strong>
                  <p>
                    {ackSent
                      ? `Delivered to ${CONTACT_EMAIL} and a confirmation email was sent to your inbox.`
                      : `Delivered to ${CONTACT_EMAIL}.`}
                  </p>
                </div>
              </div>
            ) : (
              <button type="submit" className="kyma-cta w-full">
                {sending ? 'Sending…' : 'Send message'} <Send size={19} aria-hidden="true"/>
              </button>
            )}
          </div>
        </fieldset>
      </form>
      <div role="status" className={accepted ? "sr-only" : "text-sm mt-4 text-zinc-200"}>
        {status === 'accepted' && (
          <span className="text-[var(--signal)]">
            {ackSent
              ? `Mail sent! We delivered your inquiry to ${CONTACT_EMAIL} and sent a confirmation to your inbox.`
              : `Mail sent! Your inquiry was delivered to ${CONTACT_EMAIL}.`}
          </span>
        )}
        {status === 'offline' && 'This preview cannot send messages. Use the hosted website or email us below.'}
        {status === 'error' && (errorMsg || 'We couldn’t send your message right now. Your message is still here — try again or email us directly.')}
      </div>
      <div className="flex flex-wrap gap-4 mt-4 text-sm">
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-[var(--accent-bright)] break-all">
          <Mail className="size-4 shrink-0"/>{CONTACT_EMAIL}
        </a>
      </div>
    </div>
  )
}
