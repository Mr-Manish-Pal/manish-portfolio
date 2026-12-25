import { skills } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

export function SkillsBench() {
  const { ref, visible } = useRevealWipe<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      className={`border-b border-[#2E1D1B] py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex items-baseline justify-between border-b border-[#2E1D1B] pb-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#C97A4B] tabular-nums">
              03
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#EFE6DC]">
              Capability Matrix
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8B8AA]">
            BENCH &amp; SILICON
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skills.map((group, idx) => (
            <div
              key={group.label}
              className="border border-[#2E1D1B] bg-[#231615]/60 p-5 sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-[#2E1D1B] pb-3">
                <h3 className="font-display text-xl font-bold text-[#EFE6DC]">
                  {group.label}
                </h3>
                <span className="border border-[#8C1D2B] bg-[#5E121C]/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C97A4B]">
                  0{idx + 1} · {group.level}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-[#2E1D1B] bg-[#120D0E] px-3 py-1.5 font-mono text-xs text-[#EFE6DC] hover:border-[#C97A4B] transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

