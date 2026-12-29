import React, { useEffect, useRef, useState } from 'react'

const phrases = ['runs privately in India.', 'checks GST & TDS.', 'automates monthly books.']

export function HeroCompletion({ paused }) {
  const line = useRef(null)
  const [visible, setVisible] = useState(false)
  const [frame, setFrame] = useState(null)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let inView = !window.IntersectionObserver
    function sync() {
      if (reduced.matches) setFrame(null)
      setVisible(inView && !document.hidden && !reduced.matches && !document.documentElement.dataset.intro)
    }
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    observer?.observe(line.current)
    window.addEventListener('indra:intro-end', sync)
    document.addEventListener('visibilitychange', sync)
    reduced.addEventListener('change', sync)
    sync()
    return () => {
      observer?.disconnect()
      window.removeEventListener('indra:intro-end', sync)
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!visible || paused) return
    if (!frame) {
      setFrame({ index: 0, count: phrases[0].length, deleting: false })
      return
    }
    const { index, count, deleting } = frame
    const complete = count === phrases[index].length
    const delay = deleting ? 50 : complete ? (index === 0 ? 6000 : 2200) : count === phrase.indexOf(' ') + 1 ? 420 : count === 0 ? 180 : 90
    const timer = setTimeout(() => {
      if (deleting && count === 1) {
        setFrame({ index: (index + 1) % phrases.length, count: 0, deleting: false })
      } else {
        const backspace = deleting || complete
        setFrame({ index, count: count + (backspace ? -1 : 1), deleting: backspace })
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [frame, paused, visible])

  const phrase = phrases[frame?.index ?? 0]
  const count = frame?.count ?? phrase.length
  return (
    <span ref={line} className="hero-completion">
      <span className="sr-only">{phrases[0]}</span>
      <span key={phrase} aria-hidden="true" className="hero-typing">
        <span className={frame && !paused ? 'hero-typed' : undefined}>{phrase.slice(0, count)}</span>
        {count > phrase.indexOf(' ') && !frame?.deleting && <span className="hero-suggestion">{phrase.slice(count)}</span>}
      </span>
    </span>
  )
}
