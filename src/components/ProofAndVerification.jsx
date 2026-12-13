import { IntegrationMap } from './IntegrationMap'
import React from 'react'
import { SectionLabel } from './Primitives'
import { ProofReport } from './ProofReport'

export function ProofAndVerification() {
  return (
    <>
      <ProofReport />

      {/* [07] INTEGRATIONS */}
      <section
        id="integrations"
        className="arch-grid arch-section bg-[var(--bg-dark)] text-[var(--ink-light)] py-20 sm:py-28 border-b border-white/[0.08]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="mb-5">
                <SectionLabel index="07">INTEGRATIONS</SectionLabel>
              </div>
              <h2 className="kyma-h2 text-white m-0">
                YOUR TOOLS.<br /><span className="text-[var(--accent-bright)]">YOUR SETUP.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[var(--muted-dark)] font-medium m-0">
              Explore how Indra connects your models, project files and messaging apps in one Windows workspace.
            </p>
          </div>

          <IntegrationMap />
        </div>
      </section>
    </>
  )
}
