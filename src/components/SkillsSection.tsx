import { useState } from 'react'
import { skills } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

export function SkillsSection() {
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null)
  const { ref, visible } = useRevealWipe<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      className={`border-b border-[#9B2442]/15 py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 border-b border-[#9B2442]/15 pb-5">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9B2442]">
            03 // CAPABILITY MATRIX
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-semibold text-[#260D14]">
            Platforms, Protocols &amp; Bench Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skills.map((group, idx) => {
            const isDimmed = hoveredGroup !== null && hoveredGroup !== group.label
            return (
              <div
                key={group.label}
                onMouseEnter={() => setHoveredGroup(group.label)}
                onMouseLeave={() => setHoveredGroup(null)}
                className={`gloss-card rounded-3xl p-6 transition-opacity duration-200 ${
                  isDimmed ? 'opacity-65' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#9B2442]/15 pb-3.5">
                  <h3 className="font-serif text-2xl font-semibold text-[#260D14]">
                    {group.label}
                  </h3>
                  <span className="rounded-full bg-[#EFE0E5] px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9B2442]">
                    0{idx + 1} · {group.level}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#9B2442]/20 bg-[#F7ECEF] px-3.5 py-1.5 font-mono text-xs text-[#260D14] hover:border-[#9B2442] hover:bg-[#EFE0E5] transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

