import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function IndraLogoMark({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <circle cx="24" cy="24" r="21" />
      <circle cx="24" cy="24" r="15" />
      <path d="M24 5 40 32H8L24 5Zm0 38L8 16h32L24 43Z" />
    </svg>
  )
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_'

export function ScrambleText({ text, className = '' }) {
  const [display, setDisplay] = useState(text)
  const ref = useRef(null)
  const hasPlayed = useRef(false)

  useEffect(() => {
    setDisplay(text)
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return

    let timer = null
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayed.current) {
          hasPlayed.current = true
          let iter = 0
          timer = window.setInterval(() => {
            setDisplay(
              text
                .split('')
                .map((char, idx) => {
                  if (char === ' ' || char === '[' || char === ']' || char === '.') return char
                  if (idx < iter) return text[idx]
                  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
                })
                .join('')
            )
            iter += 0.6
            if (iter >= text.length) {
              setDisplay(text)
              window.clearInterval(timer)
            }
          }, 26)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (timer) window.clearInterval(timer)
    }
  }, [text])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}

export function SectionLabel({ index, children, light = false }) {
  const labelText = Array.isArray(children) ? children.join('') : String(children ?? '')
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full font-mono-tech text-[11px] font-bold tracking-tight border ${
        light
          ? 'bg-white border-zinc-300 text-[var(--muted-light)]'
          : 'bg-[var(--surface-dark)] border-white/12 text-[var(--muted-dark)]'
      }`}
    >
      <span className={light ? 'bg-[var(--accent-strong)] text-white px-2 py-0.5 rounded-full text-[10px]' : 'text-[var(--accent-bright)]'}>
        [{index}]
      </span>
      <ScrambleText text={labelText.toUpperCase()} className={light ? 'text-[var(--ink-dark)]' : 'text-white'} />
      <span className={`animate-blink-dot ${light ? 'text-[var(--accent-strong)]' : 'text-[var(--accent-bright)]'}`} aria-hidden="true">_</span>
    </div>
  )
}

export function PixelArrow({ className = 'w-5 h-5', direction = 'right' }) {
  const rotation =
    direction === 'down'
      ? 'rotate-90'
      : direction === 'left'
      ? 'rotate-180'
      : direction === 'up'
      ? '-rotate-90'
      : ''

  return (
    <svg
      viewBox="0 0 20 20"
      className={`${className} ${rotation} transition-transform duration-300 group-hover:translate-x-1`}
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="2" y="8.5" width="3" height="3" />
      <rect x="6" y="8.5" width="3" height="3" />
      <rect x="10" y="4.5" width="3" height="3" />
      <rect x="10" y="8.5" width="3" height="3" />
      <rect x="10" y="12.5" width="3" height="3" />
      <rect x="14" y="8.5" width="3" height="3" />
    </svg>
  )
}

export function FullWidthCta({ href, onClick, children, variant = 'dark', prefix = null, target, rel }) {
  const cls = `kyma-cta group w-full ${variant === 'light' ? 'kyma-cta-light' : ''}`
  const inner = (
    <>
      <span className="flex items-center gap-3">
        {prefix && <span className="text-[var(--accent-bright)] group-hover:text-white">{prefix}</span>}
        <span>{children}</span>
      </span>
      <span className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--accent)] text-white transition-transform duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-[#09090b]">
        <PixelArrow className="w-4 h-4" />
      </span>
    </>
  )

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cls}>
        {inner}
      </button>
    )
  }

  return (
    <a href={href} target={target} rel={rel} className={cls}>
      {inner}
    </a>
  )
}

function RevealWord({ word, progress, range, highlight, baseColor, activeColor }) {
  const color = useTransform(progress, range, [baseColor, activeColor])
  return (
    <motion.span style={{ color }} className={`inline-block mr-[0.26em] ${highlight ? 'underline decoration-[var(--accent)] decoration-2 underline-offset-8' : ''}`}>
      {word}
    </motion.span>
  )
}

export function ScrollRevealStatement({ text, highlights = [], light = false, className = '' }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'center 0.45'],
  })

  const words = text.split(' ')
  const baseColor = light ? '#a1a1aa' : '#52525b'
  const activeColor = light ? '#09090b' : '#fafafa'

  return (
    <div ref={containerRef} className={className}>
      <p className="kyma-statement m-0">
        {words.map((w, idx) => {
          const start = idx / words.length
          const end = Math.min(1, start + 1.8 / words.length)
          const clean = w.replace(/[^A-Za-z0-9]/g, '').toUpperCase()
          const isHighlight = highlights.includes(clean)
          return (
            <RevealWord
              key={`${w}-${idx}`}
              word={w}
              progress={scrollYProgress}
              range={[start, end]}
              highlight={isHighlight}
              baseColor={baseColor}
              activeColor={isHighlight ? (light ? '#4338ca' : '#9aa0ff') : activeColor}
            />
          )
        })}
      </p>
    </div>
  )
}

export function EcosystemIcon({ id, className = 'w-7 h-7' }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 3c-3.2 0-3 1.4-3 3v2h6v1H7.5C5.6 9 4 10.6 4 12.5v2C4 16.4 5.6 18 7.5 18H9v-2c0-1.7 1.3-3 3-3h4.5c1.4 0 2.5-1.1 2.5-2.5V6c0-1.6-1.3-3-3-3h-4Z" />
          <path d="M15 21c3.2 0 3-1.4 3-3v-2h-6v-1h7.5c1.9 0 3.5-1.6 3.5-3.5v-2" opacity=".55" />
          <circle cx="10" cy="5.5" r=".8" fill="currentColor" />
          <circle cx="14" cy="18.5" r=".8" fill="currentColor" />
        </svg>
      )
    case 'electron':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)" />
        </svg>
      )
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="4" y="9" width="3" height="3" />
          <rect x="8" y="9" width="3" height="3" />
          <rect x="12" y="9" width="3" height="3" />
          <rect x="8" y="5" width="3" height="3" />
          <rect x="12" y="5" width="3" height="3" />
          <path d="M2 13h16.5c1.6 0 2.8-.7 3.5-2-1-.6-2-.6-2.8-.3-.3-1.3-1.2-2.2-1.2-2.2s-.8 1-.6 2.5H2c0 4.2 3.2 7 7.8 7 4.7 0 8.5-2.6 10.2-6" />
        </svg>
      )
    case 'minilm':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="6" cy="7" r="2" />
          <circle cx="6" cy="17" r="2" />
          <circle cx="12" cy="12" r="2.2" />
          <circle cx="18" cy="7" r="2" />
          <circle cx="18" cy="17" r="2" />
          <path d="M7.8 8.2 10.2 10.4M7.8 15.8l2.4-2.2M13.8 10.4l2.4-2.2M13.8 13.6l2.4 2.2" />
        </svg>
      )
    case 'ollama':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M7 10V6l2.5 2h5L17 6v4a5 5 0 0 1 2 4v5H5v-5a5 5 0 0 1 2-4Z" />
          <circle cx="9.5" cy="13" r="1" fill="currentColor" />
          <circle cx="14.5" cy="13" r="1" fill="currentColor" />
          <path d="M10.5 16h3" />
        </svg>
      )
    case 'llamacpp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 9l3 3-3 3M13 15h4" />
        </svg>
      )
    case 'vllm':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" />
          <path d="M9.5 12l2 2 3.5-4" />
        </svg>
      )
    case 'baseten':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
          <path d="M12 3v18M4 7.5l8 4.5 8-4.5" />
        </svg>
      )
    case 'openrouter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="6" cy="12" r="2.2" />
          <circle cx="18" cy="6" r="2.2" />
          <circle cx="18" cy="18" r="2.2" />
          <path d="M8.2 11.2 15.8 7M8.2 12.8l7.6 4.2" />
        </svg>
      )
    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
          <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
        </svg>
      )
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M21 4 3 11.5l6.5 2.2L18 7l-6.2 8.2 5.4 4.3L21 4Z" />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 3a8.8 8.8 0 0 0-7.6 13.2L3 21l4.9-1.3A8.8 8.8 0 1 0 12 3Z" />
          <path d="M9.5 9.5c.6 2.2 2.8 4.4 5 5l1.3-1.3" />
        </svg>
      )
    case 'tailscale':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <circle cx="6" cy="7" r="1.6" opacity=".4" />
          <circle cx="12" cy="7" r="1.6" />
          <circle cx="18" cy="7" r="1.6" opacity=".4" />
          <circle cx="6" cy="12" r="1.6" />
          <circle cx="12" cy="12" r="1.6" />
          <circle cx="18" cy="12" r="1.6" />
          <circle cx="6" cy="17" r="1.6" opacity=".4" />
          <circle cx="12" cy="17" r="1.6" />
          <circle cx="18" cy="17" r="1.6" opacity=".4" />
        </svg>
      )
    case 'windows':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3.5" y="3.5" width="7.5" height="7.5" />
          <rect x="13" y="3.5" width="7.5" height="7.5" />
          <rect x="3.5" y="13" width="7.5" height="7.5" />
          <rect x="13" y="13" width="7.5" height="7.5" />
        </svg>
      )
    case 'github':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M9 19c-4 1.2-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      )
  }
}
