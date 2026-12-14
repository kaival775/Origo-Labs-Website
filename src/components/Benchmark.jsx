import React, { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { scopes, percent, cacheShare, benchmarkPost } from '../data/benchmark'

export function Benchmark() {
  const [scope,setScope] = useState(scopes[0])
  return (
    <div id="benchmark" className="bench-layout">
      <div>
        <small>TERMINAL-BENCH 2.0 / ORIGO LABS RUN</small>
        <h2 className="kyma-h2">Indra solved <span className="whitespace-nowrap text-[var(--accent-bright)]">{percent(scopes[1])}</span> of the hard tasks.</h2>
        <p className="mt-5">Indra solved two of the three hard tasks. A basic agent on the same free service solved 0%.</p>
        <p className="mt-4">Indra’s open-source harness checks the agent’s work and asks it to fix mistakes. Two tasks passed after that extra check.</p>
        <a href={'./blog/'+benchmarkPost.id+'/'} className="mt-5 inline-flex items-center gap-2 font-semibold text-[var(--accent-bright)] hover:underline">Explore the benchmark report <ArrowUpRight size={17}/></a>
      </div>
      <div className="bench-board scroll-panel">
        <div className="bench-controls" role="group" aria-label="Compare results by difficulty">
          {scopes.slice(0, 2).map(item => <button type="button" key={item.label} aria-pressed={scope===item} onClick={()=>setScope(item)}>{item.label}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="bench-delta"><strong>{percent(scope)}</strong> solved by Indra</div>
          {['indra','baseline'].map(key => (
            <div key={key} className="bench-score">
              <div><b>{key==='indra'?'Indra':'Basic agent'}</b><span>{percent(scope,key)}</span></div>
              <div aria-hidden="true" key={scope.label} className="bench-track">
                {Array.from({length:scope.total},(_,i)=><i key={i} className={i<scope[key]?'solved':''} style={{'--delay':i*55+'ms'}}/>)}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs mt-5">Each block represents one task. Filled blocks passed every required check.</p>
        <div className="mt-6 border-t border-white/15 pt-5">
          <strong className="text-[var(--accent-bright)] text-xl">{cacheShare} of prompt tokens cached</strong>
          <p className="text-sm mt-2">Across the full sample, the provider reused earlier work for 1.33 million of Indra’s 1.78 million prompt tokens.</p>
        </div>
      </div>
    </div>
  )
}
