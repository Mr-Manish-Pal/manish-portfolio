import { Suspense, lazy, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, FileText, Mail } from 'lucide-react'
import heroImg from '../assets/hero.png'
import campusImg from '../assets/manish-campus.png'
import portraitImg from '../assets/manish-portrait.jpeg'
import { profile, socialLinks } from '../data/content'

const HardwareScene = lazy(() => import('./HardwareScene'))

type StageMode = '3d' | 'portrait' | 'campus' | 'hardware'

const STAGE_TABS: Array<{ id: StageMode; label: string; tag: string }> = [
  { id: '3d', label: '3D Rig', tag: 'INTERACTIVE PCB' },
  { id: 'portrait', label: 'Portrait', tag: 'MEERUT, IN' },
  { id: 'campus', label: 'Campus', tag: 'B.TECH ECE' },
  { id: 'hardware', label: 'Hardware', tag: 'BENCH WORK' },
]

export function Hero() {
  const [mode, setMode] = useState<StageMode>('3d')

  return (
    <section id="top" className="relative zine-grid-bg border-b border-[#9B2442]/15">
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Editorial Monograph */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#9B2442]/25 bg-[#FCF7F8] px-3.5 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#C43B5C]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#5A313D]">
                BENCH NOTE · REV 2.4 · {profile.location}
              </span>
            </div>

            <h1 className="mt-6 font-serif text-[clamp(2.75rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-[#260D14]">
              Embedded systems,{' '}
              <span className="italic text-[#9B2442]">grounded</span> in real signals.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#5A313D]">
              {profile.value} {profile.about}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="gloss-btn inline-flex items-center gap-2 rounded-full bg-[#9B2442] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#FCF7F8] shadow-md hover:bg-[#C43B5C]"
              >
                Explore Builds
                <ArrowDownRight className="h-4 w-4" />
              </a>

              {socialLinks.resumeAvailable && (
                <a
                  href={socialLinks.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="gloss-btn inline-flex items-center gap-2 rounded-full border border-[#9B2442]/30 bg-[#FCF7F8] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#260D14] hover:border-[#9B2442]"
                >
                  <FileText className="h-4 w-4 text-[#9B2442]" />
                  Resume PDF
                </a>
              )}
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-[#5A313D]">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#9B2442] transition-colors"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
                GitHub
              </a>
              <span className="text-[#E6B3BE]">/</span>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#9B2442] transition-colors"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <span className="text-[#E6B3BE]">/</span>
              <a
                href={`mailto:${socialLinks.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#9B2442] transition-colors"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>

            {/* Compact Telemetry Strip */}
            <div className="mt-9 grid grid-cols-3 gap-3">
              <div className="gloss-card rounded-2xl p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A313D]">
                  REPAIR BENCH
                </div>
                <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#260D14] tabular-nums">
                  3+ YRS
                </div>
              </div>
              <div className="gloss-card rounded-2xl p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A313D]">
                  PLATFORMS
                </div>
                <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#260D14] tabular-nums">
                  5+ MCUs
                </div>
              </div>
              <div className="gloss-card rounded-2xl p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A313D]">
                  BUILDS
                </div>
                <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#9B2442] tabular-nums">
                  11 UNITS
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Media & 3D Hardware Switcher */}
          <div className="lg:col-span-6">
            <div className="gloss-card rounded-3xl p-4 sm:p-5">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B2442]">
                  {STAGE_TABS.find((t) => t.id === mode)?.tag}
                </span>
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Hero media switcher">
                  {STAGE_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={mode === tab.id}
                      onClick={() => setMode(tab.id)}
                      className={`gloss-btn rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] ${
                        mode === tab.id
                          ? 'bg-[#9B2442] text-[#FCF7F8]'
                          : 'bg-[#EFE0E5] text-[#5A313D] hover:text-[#260D14]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-[#9B2442]/15 bg-[#EFE0E5]">
                {mode === '3d' ? (
                  <Suspense
                    fallback={
                      <div className="flex h-[340px] sm:h-[380px] items-center justify-center font-mono text-xs uppercase tracking-[0.16em] text-[#5A313D]">
                        Initializing 3D PCB Rig…
                      </div>
                    }
                  >
                    <HardwareScene />
                  </Suspense>
                ) : (
                  <div className="relative h-[340px] sm:h-[380px] w-full">
                    <img
                      src={
                        mode === 'portrait'
                          ? portraitImg
                          : mode === 'campus'
                            ? campusImg
                            : heroImg
                      }
                      alt={
                        mode === 'portrait'
                          ? 'Portrait of Manish Pal'
                          : mode === 'campus'
                            ? 'Manish Pal at Dewan VS Group of Engineering & Technology'
                            : 'Manish Pal at the electronics bench'
                      }
                      className="h-full w-full object-cover object-center transition-opacity duration-300"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260D14]/65 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between rounded-xl bg-[#FCF7F8]/90 px-3.5 py-2 backdrop-blur-md">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#260D14]">
                        {mode === 'portrait'
                          ? 'Manish Pal · Meerut'
                          : mode === 'campus'
                            ? 'Dewan VS Group · ECE'
                            : 'Hardware & Firmware Bench'}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9B2442]">
                        VERIFIED
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}