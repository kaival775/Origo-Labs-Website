import React, { useEffect, useState } from 'react'
import { observePanels } from './src/observePanels'
import Lenis from 'lenis'
import { BRAND, QUESTIONS } from './src/data/indraData'
import { Navbar } from './src/components/Navbar'
import { BrandIntro } from './src/components/BrandIntro'
import { HeroSection } from './src/components/HeroSection'
import { NvidiaInceptionBand } from './src/components/NvidiaInceptionBand'
import { ExecutorFlowSection } from './src/components/ExecutorFlowSection'
import { PhilosophyAndEstimator } from './src/components/PhilosophyAndEstimator'
import { WorkbenchAndWorkflow } from './src/components/WorkbenchAndWorkflow'
import { ProofAndVerification } from './src/components/ProofAndVerification'
import { BuilderTiersAndFooter } from './src/components/BuilderTiersAndFooter'
import { DemoModal, ImageZoomModal } from './src/components/Modals'
import { ReleaseProvider } from './src/context/ReleaseContext'

// Exported for SSR build.mjs structured data (SoftwareApplication + FAQPage)
export const repo = BRAND.repo
export const tag = BRAND.tag
export const questions = QUESTIONS

export default function App() {
  useEffect(observePanels, [])
  const [demoOpen, setDemoOpen] = useState(false)
  const [zoomImage, setZoomImage] = useState(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId = 0
    function raf(time) {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  const openImage = (file, caption) => setZoomImage({ file, caption })

  return (
    <ReleaseProvider>
      <a className="skip-link" href="#architecture">
        Skip to content
      </a>

      <Navbar />
      <BrandIntro />

      <main id="main">
        <HeroSection onOpenDemo={() => setDemoOpen(true)} />

        <NvidiaInceptionBand />

        <ExecutorFlowSection />

        <PhilosophyAndEstimator />

        <WorkbenchAndWorkflow onOpenImage={openImage} />

        <ProofAndVerification />

        <BuilderTiersAndFooter />
      </main>

      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      <ImageZoomModal imageState={zoomImage} onClose={() => setZoomImage(null)} />
    </ReleaseProvider>
  )
}

export { Blog, pages } from './src/components/Blog'
