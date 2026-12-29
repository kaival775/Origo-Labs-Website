import React from 'react'

// Set to true once you place the official dark-background badge at public/nvidia-inception-badge.png
// (Download from https://design.nvidia.com/partners/inception/nvidia-inception-program/member-badge).
const HAS_OFFICIAL_BADGE = false

export function NvidiaInceptionBand() {
  return (
    <section
      id="nvidia-inception"
      aria-labelledby="nvidia-inception-heading"
      className="bg-[var(--bg-dark)] px-[var(--pad)] py-12 sm:py-16 border-t border-white/10"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="rounded-2xl border border-white/12 bg-[#0c0c11]/95 px-6 py-7 sm:px-9 sm:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2
              id="nvidia-inception-heading"
              className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white m-0"
            >
              NVIDIA Inception Program
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted-dark)] leading-relaxed m-0">
              Origo Labs is a member of the NVIDIA Inception program, accelerating private, India-first financial AI and reliable accounting automation on private cloud and office hardware.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-center gap-2.5 shrink-0">
            {HAS_OFFICIAL_BADGE ? (
              <div className="p-2">
                <img
                  src="./nvidia-inception-badge.png"
                  alt="NVIDIA Inception Program member badge"
                  className="h-12 w-auto block"
                />
              </div>
            ) : (
              <div
                className="inline-flex items-center gap-4 px-5 py-3 min-h-[50px] border border-white/20 bg-[#09090b]"
                style={{ borderLeft: '3px solid #76b900' }}
                aria-label="NVIDIA Inception Program member"
              >
                <span className="font-display font-bold text-lg tracking-[0.08em] text-white leading-none">
                  NVIDIA
                </span>
                <span className="w-px h-6 bg-white/20" aria-hidden="true" />
                <span className="flex flex-col leading-[1.1] text-xs text-[var(--muted-dark)]">
                  <strong className="text-sm font-semibold text-white">Inception</strong>
                  <span>Program</span>
                </span>
              </div>
            )}
            <a
              href="https://www.nvidia.com/en-us/startups/"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[var(--muted-dark)] underline underline-offset-4 hover:text-white transition-colors"
            >
              About the NVIDIA Inception program
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
