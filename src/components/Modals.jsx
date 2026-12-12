import React, { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { BRAND, CHECKSUM_RECORDS, LINKS, VERIFIED_CHECKS } from '../data/indraData'

export function DemoModal({ open, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      const video = dialog.querySelector('video')
      if (video) {
        video.currentTime = 0
        video.play().catch(() => {})
      }
    } else if (!open && dialog.open) {
      const video = dialog.querySelector('video')
      if (video) video.pause()
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Indra real footage preview"
      className="indra-dialog"
    >
      <div className="flex items-center justify-between px-5 py-3.5 bg-[var(--surface-dark)] border-b border-white/15">
        <span className="font-mono-tech text-xs text-[var(--accent-bright)]">
          REAL RECORDED FOOTAGE · VOICE UI CLIP &amp; FULL DEMO LINKS
        </span>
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
          controls
          muted
          playsInline
          preload="none"
          poster="./voice-teal.webp"
          src="./voice-interface-real.mp4"
          className="w-full aspect-video bg-black border border-white/15"
        />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
          <div className="max-w-lg">
            <div className="font-display font-bold text-base text-white">
              Voice interface preview (8s silent clip from real workbench)
            </div>
            <p className="text-xs text-[var(--muted-dark)] m-0 mt-1">
              Watch the complete 3-minute narrated desktop + Docker + checkout repair film via the GitHub release asset below.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={LINKS.film}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--accent)] text-white font-mono-tech text-xs font-bold hover:bg-[var(--accent-strong)]"
            >
              <span>WATCH 3-MIN DEMO MP4</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={LINKS.xTrailer}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 text-white font-mono-tech text-xs hover:border-[var(--accent)]"
            >
              <span>75s TRAILER</span>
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

export function ManifestModal({ open, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Release validation manifest"
      className="indra-dialog"
    >
      <div className="flex items-center justify-between px-5 py-3.5 bg-[var(--surface-dark)] border-b border-white/15">
        <span className="font-mono-tech text-xs text-[var(--accent-bright)]">
          PROVENANCE / RELEASE-VALIDATION.JSON · {BRAND.tag}
        </span>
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
        <div className="grid sm:grid-cols-2 gap-3">
          {VERIFIED_CHECKS.map((chk) => (
            <div key={chk.scope} className="p-3.5 bg-[var(--surface-dark)] border border-white/10">
              <div className="font-mono-tech text-[11px] text-[var(--signal)]">{chk.scope}</div>
              <div className="font-display font-bold text-sm text-white mt-1">{chk.result}</div>
              <div className="text-xs text-[var(--muted-dark)] mt-1">{chk.note}</div>
            </div>
          ))}
        </div>

        <div className="border border-white/15 bg-[#080807] p-4 font-mono-tech text-[11px] space-y-2 overflow-x-auto">
          <div className="text-[var(--muted-dark)]"># Published release checksums ({BRAND.tag})</div>
          {CHECKSUM_RECORDS.map((r) => (
            <div key={r.file} className="text-white/90 whitespace-nowrap">
              <span className="text-[var(--accent-bright)]">{r.sha256}</span>  {r.file}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between items-center gap-3 pt-2 border-t border-white/10">
          <span className="text-xs text-[var(--muted-dark)]">
            Scope: Local development PC checks on Windows x64 candidate; second physical PC validation remains open.
          </span>
          <a
            href={LINKS.validation}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-full bg-[var(--accent)] text-white font-mono-tech text-xs font-bold inline-flex items-center gap-1"
          >
            <span>VIEW VALIDATION.MD ON GITHUB</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </dialog>
  )
}

export function NoteModal({ note, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (note && !dialog.open) dialog.showModal()
    else if (!note && dialog.open) dialog.close()
  }, [note])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label={note?.title || 'Engineering note'}
      className="indra-dialog"
    >
      {note && (
        <>
          <div className="flex items-center justify-between px-5 py-3.5 bg-[var(--surface-dark)] border-b border-white/15">
            <span className="font-mono-tech text-xs text-[var(--accent-bright)]">
              {note.date} · {note.category}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#050505] border border-white/20 font-mono-tech text-xs text-white hover:border-[var(--accent)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>CLOSE</span>
            </button>
          </div>
          <div className="p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="kyma-h3 text-white mb-2">{note.title}</h3>
              <div className="font-mono-tech text-xs text-[var(--muted-dark)]">
                By {note.author} · {note.role}
              </div>
            </div>

            <p className="text-base text-white/90 leading-relaxed">{note.excerpt}</p>

            <ul className="space-y-3 pl-5 list-disc text-sm text-[var(--muted-dark)] leading-relaxed">
              {note.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/15 flex justify-end">
              <a
                href={note.sourceLink}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-full bg-[var(--accent)] text-white font-mono-tech text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>OPEN FULL SOURCE DOCUMENT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
