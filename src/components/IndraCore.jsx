import React, { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { IndraLogoMark } from './Primitives'

// Perspective projection of a braided field around the workstation mark.
function renderField(ctx, size, t, tiltX, tiltY, mode, compact) {
  const { cos, sin, PI } = Math
  const count = compact ? 116 : 192
  const bands = compact ? 23 : 38
  const angle = tiltY * 0.36 + 0.22 * sin(t * 0.55)
  const roll = tiltX * 0.38 + t * 0.095
  const ca = cos(angle), sa = sin(angle), cr = cos(roll), sr = sin(roll)
  ctx.clearRect(0, 0, size, size)
  ctx.save()
  ctx.translate(size / 2, size / 2)
  ctx.scale(size / 500, size / 500)
  ctx.globalCompositeOperation = 'lighter'
  for (let j = 0; j < bands; j++) {
    const b = j / bands * PI * 2
    const wave = cos(b + t * 0.38)
    ctx.fillStyle = j % 11 === 0 ? '#a8eaff' : j % 3 ? '#6964ff' : '#af9bff'
    for (let i = 0; i < count; i++) {
      const a = (i + j * 0.23) / count * PI * 2 + t * 0.075
      const phase = (3 + mode) * a + t * 0.52
      const radius = 146 + 31 * cos(phase + b) + 21 * sin(b) + 10 * wave
      const depth = 52 * sin(phase + b) + 28 * cos(b)
      const x = radius * cos(a), y = radius * sin(a) * ca - depth * sa
      const z = radius * sin(a) * sa + depth * ca
      const scale = 780 / (800 - z)
      const dot = (compact ? 2 : 1.45) * scale * (1 + 0.38 * wave)
      ctx.globalAlpha = Math.max(0.1, Math.min(1, 0.48 + z / 320 + 0.23 * cos(phase - b)))
      ctx.fillRect((x * cr - y * sr) * scale, (x * sr + y * cr) * scale, dot, dot)
    }
  }
  ctx.restore()
}

export function IndraCore({ active, select }) {
  const canvas = useRef(null)
  const time = useRef(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    if (!ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame, last = 0, visible = false, x = 0, y = 0, dx = 0, dy = 0
    const paint = () => renderField(ctx, el.width, time.current, x, y, active, el.clientWidth < 400)
    function tick(now) {
      frame = requestAnimationFrame(tick)
      if (now - last < 32) return
      time.current += Math.min(50, now - last) / 1000
      last = now
      x += (dx - x) * 0.1
      y += (dy - y) * 0.1
      paint()
    }
    function sync() {
      cancelAnimationFrame(frame)
      if (visible && !document.hidden && !document.documentElement.dataset.intro && !paused && !motion.matches) frame = requestAnimationFrame(tick)
    }
    function point(e) {
      const box = el.getBoundingClientRect()
      dx = (e.clientX - box.left) / box.width * 2 - 1
      dy = (e.clientY - box.top) / box.height * 2 - 1
    }
    function reset() { dx = dy = 0 }
    const resize = new ResizeObserver(() => {
      el.width = el.height = Math.min(1080, Math.round(el.clientWidth * Math.min(devicePixelRatio, 2)))
      paint()
    })
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    resize.observe(el)
    view.observe(el)
    el.addEventListener('pointermove', point)
    el.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('indra:intro-end', sync)
    motion.addEventListener('change', sync)
    return () => {
      view.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', point)
      el.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('indra:intro-end', sync)
      motion.removeEventListener('change', sync)
    }
  }, [active, paused])

  return <div className="indra-core" role="group" aria-label="Explore workstation simulations">
    <canvas width="500" height="500" ref={canvas} aria-hidden="true" />
    <IndraLogoMark className="core-symbol" />
    {['Verify code', 'Scan files', 'Check model'].map((label, index) =>
      <a key={label} href="#hero-workbench" className={'core-node font-mono-tech node-' + index}
        aria-label={'Preview simulation: ' + label} aria-current={active === index ? 'true' : undefined}
        onClick={() => select(index)}>{label}</a>
    )}
    <button className="core-pause" type="button" onClick={() => setPaused(!paused)}
      aria-label={paused ? 'Resume animation' : 'Pause animation'}>
      {paused ? <Play size={14}/> : <Pause size={14}/>}
    </button>
  </div>
}
