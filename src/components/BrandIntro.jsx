import React from 'react'
import { IndraLogoMark } from './Primitives'

export function BrandIntro() {
  return (
    <div className="brand-intro" style={{ display: 'none' }}>
      <div className="intro-sky" aria-hidden="true">
        <svg className="intro-orbits" viewBox="-250 -250 500 500" fill="none">
          {Array.from({length: 12}, (_, i) => (
            <g key={i} transform={`rotate(${i * 15})`}>
              <ellipse rx="242" ry="100" stroke="#9297ff" strokeOpacity=".37" strokeWidth=".65"/>
              <ellipse rx="242" ry="100" stroke="#c6cbff" strokeWidth="1.1"
                pathLength="100" strokeDasharray="6 94" strokeDashoffset={-i * 8}/>
            </g>
          ))}
        </svg>
        <div className="intro-flare" />
      </div>
      <div className="intro-mark">
        <IndraLogoMark className="intro-guide" />
        <IndraLogoMark className="intro-glyph" />
      </div>
      <div className="intro-name" aria-hidden="true">
        <div>{Array.from('INDRA', (letter, i) =>
          <span key={letter} style={{ '--step': i }}>{letter}</span>
        )}</div>
        <small>BY ORIGO LABS</small>
      </div>
      <button type="button" className="intro-skip">Skip intro ↗</button>
    </div>
  )
}
