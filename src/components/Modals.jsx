import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Film, Play, X } from 'lucide-react'

const DEMO_TABS = [
  {
    id: 'ad',
    label: '44s Launch Film',
    src: './indra-launch-ad.mp4',
    poster: './formal-video-poster.jpg',
    title: 'Indra v2.0.0-setu — 44s Launch Film',
    description:
      'Beat-synced launch cut featuring real footage of local inference, VS Code diffs, Docker isolation, signed audit ledger, Nexus & Proof, Telegram remote (blurred), and Peers.',
    ctaLabel: 'OPEN FULL-RES LAUNCH FILM',
  },
  {
    id: 'full',
    label: '5m 26s Full Demo',
    src: './indra-v2-demo.mp4',
    poster: './voice-teal.webp',
    title: 'Indra v2.0.0-setu — Full Narrated Walkthrough (5m 26s)',
    description:
      'End-to-end narrated walkthrough: PulsePay Checkout local AI, VS Code side-by-side diff, Knowledge Vault & Dual RBAC, Models & Auto Routing, Audit Trail, Nexus & Proof, live Docker Rust execution, Telegram pairing, Peers, 95 MCP tools, languages, and themes.',
    ctaLabel: 'OPEN FULL DEMO MP4',
  },
]

export function DemoModal({ open, onClose }) {
  const [activeTab, setActiveTab] = useState('ad')
  const ref = useRef(null)
  const videoRef = useRef(null)
  const current = DEMO_TABS.find((t) => t.id === activeTab) || DEMO_TABS[0]

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      const video = videoRef.current
      if (video) {
        video.currentTime = 0
        video.play().catch(() => {})
      }
    } else if (!open && dialog.open) {
      const video = videoRef.current
      if (video) video.pause()
      dialog.close()
    }
  }, [open])

  function handleSelectTab(tabId) {
    setActiveTab(tabId)
    requestAnimationFrame(() => {
      const video = videoRef.current
      if (!video) return
      video.currentTime = 0
      video.load()
      video.play().catch(() => {})
    })
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Indra v2.0.0-setu real footage demo"
      className="indra-dialog"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[var(--surface-dark)] border-b border-white/15">
        <div className="flex items-center gap-2">
          <span className="font-mono-tech text-xs text-[var(--accent-bright)] mr-2 hidden sm:inline">
            REAL RECORDED FOOTAGE · v2.0.0-SETU
          </span>
          {DEMO_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono-tech text-[11px] border transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-white font-bold'
                  : 'bg-white/5 border-white/15 text-[var(--muted-dark)] hover:text-white'
              }`}
            >
              {tab.id === 'ad' ? <Film className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#050505] border border-white/20 font-mono-tech text-xs text-white hover:border-[var(--accent)] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>CLOSE</span>
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <video
          key={current.id}
          ref={videoRef}
          controls
          playsInline
          preload="metadata"
          poster={current.poster}
          src={current.src}
          className="w-full aspect-video bg-black border border-white/15"
        />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
          <div className="max-w-xl">
            <div className="font-display font-bold text-base text-white">
              {current.title}
            </div>
            <p className="text-xs text-[var(--muted-dark)] m-0 mt-1 leading-relaxed">
              {current.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={current.src}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--accent)] text-white font-mono-tech text-xs font-bold hover:bg-[var(--accent-strong)]"
            >
              <span>{current.ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export function ImageZoomModal({ imageState, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (imageState && !dialog.open) dialog.showModal()
    else if (!imageState && dialog.open) dialog.close()
  }, [imageState])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label={imageState?.caption || 'Enlarged screenshot'}
      className="indra-dialog"
    >
      {imageState && (
        <>
          <div className="flex items-center justify-between px-5 py-3.5 bg-[var(--surface-dark)] border-b border-white/15">
            <span className="font-mono-tech text-xs text-white truncate pr-4">
              {imageState.caption}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#050505] border border-white/20 font-mono-tech text-xs text-white hover:border-[var(--accent)] cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
              <span>CLOSE</span>
            </button>
          </div>
          <div className="p-4 sm:p-6 bg-[#080807]">
            <img
              src={`./${imageState.file}`}
              alt={imageState.caption}
              className="w-full max-h-[74svh] object-contain mx-auto border border-white/15"
            />
            <div className="mt-3 flex justify-end">
              <a
                href={`./${imageState.file}`}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1"
              >
                <span>OPEN FULL RESOLUTION</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
