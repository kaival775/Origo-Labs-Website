import React, { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Mail, Send } from 'lucide-react'
import { CONTACT_EMAIL } from '../data/indraData'

const service = 'https://formsubmit.co'
const control = 'mt-2 w-full rounded-xl border border-white/15 bg-[#09090d] px-3.5 py-3 text-base text-white focus:border-[var(--accent-bright)]'

export function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [note, setNote] = useState('')
  const accepted = status === 'accepted'
  const interest = useRef(null)
  useEffect(() => {
    function choosePartnership() {
      if (interest.current && !interest.current.closest('fieldset').disabled) {
        interest.current.value = 'Corporate Harness design partnership'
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
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch(`${service}/ajax/${CONTACT_EMAIL}`, {
        method: 'POST', headers: { Accept: 'application/json' },
        body: data, signal: controller.signal, credentials: 'omit', redirect: 'error',
      })
      if (!response.ok) throw new Error('Request failed')
      const result = await response.json()
      if (/activat|confirm your email/i.test(result.message || '')) {
        setStatus('activation')
      } else if (result.success === true || result.success === 'true') {
        setNote(data.get('message').slice(0, 96))
        form.reset()
        setStatus('accepted')
      } else {
        setStatus('error')
      }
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
        <div className="font-mono-tech text-xs text-[var(--accent-bright)]">ORIGO LABS</div>
        <h3 className="font-display font-extrabold text-2xl uppercase text-white mt-1">Contact us</h3>
        <p className="text-sm text-[var(--muted-dark)] mt-2">Ask about Indra, share feedback or tell us what you’d like to automate.</p>
      </div>
      <form action={`${service}/${CONTACT_EMAIL}`} method="post" onSubmit={submit}
        onInput={e => { e.target.setCustomValidity(''); if (accepted) setNote(''); if (!sending) setStatus('idle') }}
        aria-busy={sending} aria-label="Contact Origo Labs">
        <input type="hidden" name="_subject" value="Indra website inquiry | Origo Labs" />
        <input type="hidden" name="_template" value="table" />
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
              <option>General inquiry</option>
              <option>Business pilot</option>
              <option>Corporate Harness design partnership</option>
              <option>Connect a local model</option>
              <option>Help setting up local AI</option>
              <option>Connect a cloud API</option>
              <option>Product feedback</option>
            </select>
          </label>
          <label className="block">Message *
            <textarea className={control} name="message" required rows={4} maxLength={3000}
              placeholder="How can we help?" />
          </label>
          <label className="flex items-start gap-3 text-sm text-zinc-300">
            <input type="checkbox" required className="mt-1 size-4 shrink-0 accent-indigo-500"/>
            <span>I agree to send my details through FormSubmit so Origo Labs can reply. Please leave out passwords, API keys and confidential data.</span>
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
                  <strong>Thanks for reaching out.</strong>
                  <p>Accepted for delivery to Origo Labs.</p>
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
        {status === 'accepted' && <span className="text-[var(--signal)]">Thanks! Your inquiry was accepted for delivery to Origo Labs.</span>}
        {status === 'activation' && 'Our contact inbox is awaiting activation. Please use the email link below for now.'}
        {status === 'offline' && 'This preview cannot send messages. Use the hosted website or email us below.'}
        {status === 'error' && 'We couldn’t confirm submission. Your message is still here. Try again or email us directly.'}
      </div>
      <div className="flex flex-wrap gap-4 mt-4 text-sm">
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-[var(--accent-bright)] break-all">
          <Mail className="size-4 shrink-0"/>{CONTACT_EMAIL}
        </a>
      </div>
    </div>
  )
}
