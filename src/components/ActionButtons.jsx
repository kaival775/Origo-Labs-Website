/*
From Uiverse.io by satyamchaudharydev - https://uiverse.io/satyamchaudharydev/hungry-parrot-44
MIT License, Copyright (c) satyamchaudharydev (satyam)

From Uiverse.io by Masoodaykhan - https://uiverse.io/Masoodaykhan/gentle-fox-8
MIT License, Copyright (c) nathAd17 (nathan ady), Masoodaykhan (Masood Ahmed Khan)

From Uiverse.io by itay1313 - https://uiverse.io/itay1313/orange-otter-84
MIT License, Copyright (c) itay1313 (Itay Haephrati)
*/
import React from 'react'
import { Play } from 'lucide-react'

export function BackToTop() {
  return (
    <a href="#overview" className="origo-top" aria-label="Back to top">
      {['original', 'clone'].map(layer => (
        <span key={layer} className={layer} aria-hidden="true">
          <span>Back</span><span>to</span><span>top</span>
        </span>
      ))}
      <svg aria-hidden="true" strokeWidth="2" stroke="currentColor" viewBox="0 0 24 24" fill="none" width="20">
        <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </a>
  )
}

export function DownloadLink({ compact = false, children }) {
  const size = compact
    ? 'hidden sm:flex h-[38px] pl-3.5 pr-1.5 text-xs'
    : 'flex px-4 py-2 text-lg'
  return (
    <a href="#download" className={`origo-windows ${size} font-sans justify-center gap-2 items-center whitespace-nowrap text-white bg-[var(--surface-dark)] backdrop-blur-md lg:font-semibold isolate before:absolute before:w-full before:transition-all before:duration-700 before:-left-full hover:before:left-0 before:rounded-full before:bg-[var(--accent-strong)] hover:text-gray-50 before:-z-10 before:aspect-square hover:before:scale-150 relative z-10 overflow-hidden border border-white/20 hover:border-white/30 transition-colors rounded-full group`}>
      {children}
      <svg aria-hidden="true" viewBox="0 0 16 19" className={`${compact ? "size-6 p-1.5" : "size-8 p-2"} bg-white/10 group-hover:bg-white/20 group-hover:rotate-90 ease-linear duration-300 rounded-full rotate-45`}>
        <path className="fill-[var(--ink-light)]" d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z" />
      </svg>
    </a>
  )
}

export function WatchDemo({ onClick }) {
  return <button type="button" className="origo-demo" onClick={onClick}><span>Watch demo</span><Play size={14} fill="currentColor" aria-hidden="true" /></button>
}
