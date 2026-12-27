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
      className={`border-b border-[#F2C8D2]/15 py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 border-b border-[#F2C8D2]/15 pb-5">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F2C8D2]">
            03 // CAPABILITY MATRIX
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-semibold text-[#FDF2F4]">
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
                <div className="flex items-center justify-between border-b border-[#F2C8D2]/15 pb-3.5">
                  <h3 className="font-serif text-2xl font-semibold text-[#FDF2F4]">
                    {group.label}
                  </h3>
                  <span className="rounded-full border border-[#F2C8D2]/25 bg-[#3A0A15]/70 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2C8D2]">
                    0{idx + 1} · {group.level}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#F2C8D2]/22 bg-[#3A0A15]/60 px-3.5 py-1.5 font-mono text-xs text-[#FDF2F4] hover:border-[#F2C8D2] hover:bg-[#8F1D3A] transition-colors"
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
