import { Suspense, lazy, useState } from 'react'
import heroImg from '../assets/hero.png'
import campusImg from '../assets/manish-campus.png'
import portraitImg from '../assets/manish-portrait.jpeg'
import { experience, profile } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

const HardwareScene = lazy(() => import('./HardwareScene'))

const LAB_PHOTOS = [
  {
    id: 'bench',
    label: '01 · BENCH',
    src: heroImg,
    alt: 'Manish Pal working at the electronics bench',
    note: 'Fault tracing & soldering — 3 years of hands-on board repair.',
  },
  {
    id: 'campus',
    label: '02 · CAMPUS',
    src: campusImg,
    alt: 'Manish Pal at Dewan VS Group of Engineering & Technology',
    note: 'B.Tech ECE (2025–2029) · Dewan VS Group of Engineering & Technology.',
  },
  {
    id: 'portrait',
    label: '03 · PORTRAIT',
    src: portraitImg,
    alt: 'Portrait of Manish Pal',
    note: 'Meerut, Uttar Pradesh — Embedded systems & firmware.',
  },
]

export function AboutBenchStage() {
  const [activePhoto, setActivePhoto] = useState(0)
  const { ref, visible } = useRevealWipe<HTMLElement>()
  const current = LAB_PHOTOS[activePhoto]

  return (
    <section
      id="about"
      ref={ref}
      className={`border-b border-[#2E1D1B] py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex items-baseline justify-between border-b border-[#2E1D1B] pb-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#C97A4B] tabular-nums">
              01
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#EFE6DC]">
              The Engineer &amp; The Bench
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8B8AA]">
            FIELD NOTES // EXPERIENCE
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Bio + Experience Ledger */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#C8B8AA]">
              <p className="text-[#EFE6DC]">{profile.about}</p>
              <p>{profile.aboutMore}</p>
            </div>

            <div className="border border-[#2E1D1B] bg-[#231615]/60">
              <div className="border-b border-[#2E1D1B] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C97A4B]">
                EXPERIENCE LEDGER
              </div>
              <div className="divide-y divide-[#2E1D1B]">
                {experience.map((item) => (
                  <div key={item.title} className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#EFE6DC]">
                        {item.title}
                      </h3>
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C97A4B]">
                        {item.duration}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8B8AA]">
                      {item.date}
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C8B8AA]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3D PCB Inspection Rig */}
            <Suspense
              fallback={
                <div className="flex h-[320px] items-center justify-center border border-[#2E1D1B] bg-[#231615] font-mono text-xs uppercase tracking-[0.2em] text-[#C8B8AA]">
                  Loading 3D PCB Rig…
                </div>
              }
            >
              <HardwareScene />
            </Suspense>
          </div>

          {/* Right: Interactive Lab Photo Switcher */}
          <div className="lg:col-span-6">
            <div className="border border-[#2E1D1B] bg-[#231615] p-3 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#2E1D1B] pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8B8AA]">
                  LAB ARCHIVE // PLATES
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {LAB_PHOTOS.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActivePhoto(idx)}
                      className={`stamp-btn border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${
                        idx === activePhoto
                          ? 'border-[#C97A4B] bg-[#8C1D2B] text-[#EFE6DC]'
                          : 'border-[#2E1D1B] bg-[#120D0E] text-[#C8B8AA] hover:border-[#C97A4B]/60'
                      }`}
                    >
                      {photo.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative aspect-[4/5] overflow-hidden bg-[#120D0E]">
                <img
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  className="h-full w-full object-cover object-center grayscale-[15%] contrast-[1.05] transition-opacity duration-300"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120D0E]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 border-l-2 border-[#C97A4B] bg-[#120D0E]/90 px-3.5 py-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C97A4B]">
                    MARGINALIA // {current.label}
                  </div>
                  <p className="mt-1 font-serif italic text-base text-[#EFE6DC]">
                    {current.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

