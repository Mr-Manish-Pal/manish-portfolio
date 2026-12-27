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
    <section id="top" className="relative zine-grid-bg border-b border-[#F2C8D2]/15">
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Editorial Monograph */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F2C8D2]/25 bg-[#3A0A15]/70 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#E85D7D]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#F2C8D2]">
                BENCH NOTE · REV 2.4 · {profile.location}
              </span>
            </div>

            <h1 className="mt-6 font-serif text-[clamp(2.75rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-[#FDF2F4]">
              Embedded systems,{' '}
              <span className="italic text-[#F2C8D2]">grounded</span> in real signals.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#E6C6CE]">
              {profile.value} {profile.about}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="gloss-btn inline-flex items-center gap-2 rounded-full bg-[#FDF2F4] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#3A0A15] shadow-lg hover:bg-[#F2C8D2]"
              >
                Explore Builds
                <ArrowDownRight className="h-4 w-4 text-[#8F1D3A]" />
              </a>

              {socialLinks.resumeAvailable && (
                <a
                  href={socialLinks.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="gloss-btn inline-flex items-center gap-2 rounded-full border border-[#F2C8D2]/35 bg-[#3A0A15]/55 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#FDF2F4] hover:border-[#F2C8D2] hover:bg-[#5D1426]"
                >
                  <FileText className="h-4 w-4 text-[#F2C8D2]" />
                  Resume PDF
                </a>
              )}
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-[#E6C6CE]">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#FDF2F4] transition-colors"
              >
                <ArrowUpRight className="h-3.5 w-3.5 text-[#F2C8D2]" />
                GitHub
              </a>
              <span className="text-[#F2C8D2]/35">/</span>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#FDF2F4] transition-colors"
              >
                <ArrowUpRight className="h-3.5 w-3.5 text-[#F2C8D2]" />
                LinkedIn
              </a>
              <span className="text-[#F2C8D2]/35">/</span>
              <a
                href={`mailto:${socialLinks.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#FDF2F4] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#F2C8D2]" />
                Email
              </a>
            </div>

            {/* Compact Telemetry Strip */}
            <div className="mt-9 grid grid-cols-3 gap-3">
              <div className="gloss-card rounded-2xl p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E6C6CE]">
                  REPAIR BENCH
                </div>
                <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#FDF2F4] tabular-nums">
                  3+ YRS
                </div>
              </div>
              <div className="gloss-card rounded-2xl p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E6C6CE]">
                  PLATFORMS
                </div>
                <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#FDF2F4] tabular-nums">
                  5+ MCUs
                </div>
              </div>
              <div className="gloss-card rounded-2xl p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E6C6CE]">
                  BUILDS
                </div>
                <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#F2C8D2] tabular-nums">
                  11 UNITS
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Media & 3D Hardware Switcher */}
          <div className="lg:col-span-6">
            <div className="gloss-card rounded-3xl p-4 sm:p-5">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2C8D2]">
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
                          ? 'bg-[#F2C8D2] text-[#3A0A15] font-semibold'
                          : 'bg-[#3A0A15]/75 text-[#E6C6CE] hover:text-[#FDF2F4]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-[#F2C8D2]/20 bg-[#3D0B17]">
                {mode === '3d' ? (
                  <Suspense
                    fallback={
                      <div className="flex h-[340px] sm:h-[380px] items-center justify-center font-mono text-xs uppercase tracking-[0.16em] text-[#E6C6CE]">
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
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#26050D]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between rounded-xl border border-[#F2C8D2]/25 bg-[#3A0A15]/85 px-3.5 py-2 backdrop-blur-md">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FDF2F4]">
                        {mode === 'portrait'
                          ? 'Manish Pal · Meerut'
                          : mode === 'campus'
                            ? 'Dewan VS Group · ECE'
                            : 'Hardware & Firmware Bench'}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2C8D2]">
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
