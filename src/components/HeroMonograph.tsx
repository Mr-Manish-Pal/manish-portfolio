import { ArrowDownRight, FileText, Terminal } from 'lucide-react'
import heroImg from '../assets/hero.png'
import { profile, socialLinks } from '../data/content'
import { useScrollProgress } from '../hooks/useLabMotion'

export function HeroMonograph() {
  const progress = useScrollProgress()
  const parallaxY = Math.round(progress * 42)

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#2E1D1B] lab-ruled-bg"
    >
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
        {/* Top registration bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#2E1D1B] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8B8AA]">
          <div className="flex items-center gap-3">
            <span className="border border-[#8C1D2B] bg-[#5E121C]/50 px-2 py-0.5 text-[#EFE6DC]">
              REV 2026.1
            </span>
            <span>{profile.location}</span>
          </div>
          <div className="flex items-center gap-2 text-[#C97A4B]">
            <Terminal className="h-3.5 w-3.5" />
            <span>EMBEDDED · FIRMWARE · BENCH DEBUG</span>
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-baseline gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C97A4B]">
                00 // FIELD MONOGRAPH
              </span>
              <span className="h-[1px] flex-1 bg-[#2E1D1B]" />
            </div>

            <h1 className="font-display text-[clamp(2.85rem,7vw,5.75rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.03em] text-[#EFE6DC]">
              {profile.name}
            </h1>

            <p className="mt-3 font-serif italic text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.1] text-[#C97A4B]">
              Signals, solder &amp; deterministic firmware.
            </p>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#C8B8AA]">
              {profile.value} {profile.about}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="stamp-btn inline-flex items-center gap-2.5 border border-[#8C1D2B] bg-[#8C1D2B] px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#EFE6DC] hover:bg-[#5E121C]"
              >
                Inspect Builds
                <ArrowDownRight className="h-4 w-4" />
              </a>

              {socialLinks.resumeAvailable && (
                <a
                  href={socialLinks.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="stamp-btn inline-flex items-center gap-2 border border-[#2E1D1B] bg-[#231615] px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#EFE6DC] hover:border-[#C97A4B]"
                >
                  <FileText className="h-4 w-4 text-[#C97A4B]" />
                  Resume PDF
                </a>
              )}
            </div>

            {/* Bench telemetry strip */}
            <div className="mt-10 grid grid-cols-3 border border-[#2E1D1B] bg-[#231615]/70">
              <div className="border-r border-[#2E1D1B] p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B8AA]">
                  REPAIR BENCH
                </div>
                <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#EFE6DC] tabular-nums">
                  3+ YRS
                </div>
              </div>
              <div className="border-r border-[#2E1D1B] p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B8AA]">
                  MCU PLATFORMS
                </div>
                <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#EFE6DC] tabular-nums">
                  5+ FAMILIES
                </div>
              </div>
              <div className="p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B8AA]">
                  DOCUMENTED BUILDS
                </div>
                <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#C97A4B] tabular-nums">
                  11 UNITS
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Matte-framed hero photograph with registration marks */}
          <div className="lg:col-span-5">
            <div className="relative border border-[#2E1D1B] bg-[#231615] p-3">
              {/* Corner registration ticks */}
              <span className="absolute -top-1.5 -left-1.5 h-3 w-3 border-t-2 border-l-2 border-[#C97A4B]" />
              <span className="absolute -top-1.5 -right-1.5 h-3 w-3 border-t-2 border-r-2 border-[#C97A4B]" />
              <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b-2 border-l-2 border-[#C97A4B]" />
              <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b-2 border-r-2 border-[#C97A4B]" />

              <div className="relative aspect-[4/5] overflow-hidden bg-[#120D0E]">
                <img
                  src={heroImg}
                  alt="Manish Pal at the electronics bench"
                  className="h-full w-full object-cover object-center grayscale-[18%] contrast-[1.06] transition-transform duration-150"
                  style={{ transform: `translateY(${parallaxY * 0.35}px) scale(1.04)` }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120D0E]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#EFE6DC]">
                  <span className="bg-[#120D0E]/85 px-2 py-1 border border-[#2E1D1B]">
                    FIG 01 · BENCH_MAIN
                  </span>
                  <span className="bg-[#5E121C]/90 px-2 py-1 text-[#EFE6DC]">
                    ECE · AKTU
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

