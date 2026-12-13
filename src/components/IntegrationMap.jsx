import React, { useState } from 'react'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { INTEGRATIONS, LINKS } from '../data/indraData'
import { EcosystemIcon, IndraLogoMark } from './Primitives'

export function IntegrationMap() {
  const [selected, setSelected] = useState(0)
  const group = INTEGRATIONS[selected]
  return (
    <div className="integration-map scroll-panel">
      <div className="integration-options" role="group" aria-label="Explore integrations">
        {INTEGRATIONS.map(({ title, description }, i) => (
          <button type="button" key={title} aria-pressed={selected === i}
            aria-controls="integration-network" onClick={() => setSelected(i)}>
            <span className="font-mono-tech text-xs" aria-hidden="true">0{i + 1}</span>
            <span>
              <strong className="block font-display text-lg tracking-tight">{title}</strong>
              <span className="block text-sm mt-1 leading-relaxed text-zinc-400">{description}</span>
            </span>
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div id="integration-network" aria-live="polite" aria-atomic="true">
        <svg className="network-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {['M50 50 C32 50 40 22 22 22','M50 50 C68 50 60 22 78 22',
            'M50 50 C32 50 40 78 22 78','M50 50 C68 50 60 78 78 78'].map(d => (
              <g key={d}>
                <path d={d} />
                <path d={d} pathLength="100" className="network-pulse" />
              </g>
          ))}
        </svg>
        <div className="network-hub" aria-hidden="true"><IndraLogoMark className="size-9" /></div>
        <ul className="absolute inset-0" key={group.title} aria-label={group.title}>
          {group.items.map(([id, name], i) => (
            <li key={id} style={{'--order': i}}>
              <span><EcosystemIcon id={id} className="size-6" /></span>
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div className="integration-links">
        <a href="#pilot-form">Get setup help <ArrowUpRight size={16} /></a>
        <a href={LINKS.guide + 'providers.md'} target="_blank" rel="noreferrer">Provider guide <ArrowUpRight size={16} /></a>
      </div>
    </div>
  )
}
