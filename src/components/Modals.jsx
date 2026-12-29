import React, { useEffect, useRef } from 'react'
import { ArrowUpRight, Play, X } from 'lucide-react'

const DEMO_VIDEO = {
  src: './indra-v2-demo.mp4',
  poster: './voice-teal.webp',
  title: 'Indra Core — Full Narrated Walkthrough (5m 26s)',
  description:
    'End-to-end walkthrough of the core Indra runtime powering Indra Finance OS: private local AI, separate client folders & staff permissions, tamper-proof audit logs, isolated execution, and approvals.',
  ctaLabel: 'OPEN FULL DEMO MP4',
}

export function DemoModal({ open, onClose }) {
  const ref = useRef(null)
  const videoRef = useRef(null)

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

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Indra platform walkthrough demo"
      className="indra-dialog"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[var(--surface-dark)] border-b border-white/15">
        <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--accent-bright)]">
          <Play className="w-3.5 h-3.5" />
          <span>PLATFORM DEMO · 5M 26S</span>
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
          ref={videoRef}
          controls
          playsInline
          preload="metadata"
          poster={DEMO_VIDEO.poster}
          src={DEMO_VIDEO.src}
          className="w-full aspect-video bg-black border border-white/15"
        />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
          <div className="max-w-xl">
            <div className="font-display font-bold text-base text-white">
              {DEMO_VIDEO.title}
            </div>
            <p className="text-xs text-[var(--muted-dark)] m-0 mt-1 leading-relaxed">
              {DEMO_VIDEO.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={DEMO_VIDEO.src}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--accent)] text-white font-mono-tech text-xs font-bold hover:bg-[var(--accent-strong)]"
            >
              <span>{DEMO_VIDEO.ctaLabel}</span>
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
