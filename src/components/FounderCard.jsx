import React from 'react'
import { ArrowUpRight, Globe, Mail, BookOpen, Shield, MessageSquare, GitFork } from 'lucide-react'

const links = {
  GitHub: [GitFork, 'GitHub'],
  WEB: [Globe, 'Portfolio'],
  ARCH: [BookOpen, 'Architecture guide'],
  MAIL: [Mail, 'Email'],
  PILOT: [MessageSquare, 'Discuss a pilot'],
  SEC: [Shield, 'Security policy'],
}

function FounderArt({ variant }) {
  return (
    <svg className="founder-art" viewBox="-125 -90 250 180" fill="none" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => {
        const t = i / 31
        const angle = [t * 175, -42 + t * 84, t * 140][variant]
        const x = [0, 138 * t - 69, 44][variant]
        return (
          <ellipse key={i} rx={[105, 32, 58][variant]} ry={[44, 88, 77][variant]}
            transform={`rotate(${angle}) translate(${x} 0)`}
            stroke="currentColor" strokeWidth=".85" opacity={.35 + .6 * t} />
        )
      })}
    </svg>
  )
}

export function FounderCard({ member, variant }) {
  return (
    <article className="founder-card studio-card-light flex flex-col overflow-hidden">
      <div className="founder-cover" aria-hidden="true">
        <FounderArt variant={variant} />
        <span className="font-display font-extrabold text-5xl tracking-tighter">{member.monogram}</span>
      </div>
      <div className="p-5 xl:p-7 flex flex-col grow">
        <p className="font-mono-tech text-[11px] font-bold text-[var(--accent-strong)]">{member.role}</p>
        <h3 className="font-display text-2xl font-extrabold tracking-tight mt-1">{member.name}</h3>
        <p className="text-sm text-[var(--muted-light)] mt-3 mb-5 leading-relaxed">{member.focus}</p>
        <div className="mt-auto flex items-center gap-1.5 border-t border-zinc-200 pt-4">
          {member.links.map(({ label, href }) => {
            const [Icon, title] = links[label] ?? [ArrowUpRight, label]
            const external = href.startsWith('https:')
            return (
              <a key={label} href={href} title={title} aria-label={member.name + ' · ' + title}
                target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}
                className="founder-link">
                {label === 'LinkedIn' && title}
                <Icon size={16} aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </div>
    </article>
  )
}
