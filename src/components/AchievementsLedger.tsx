import { achievements, certifications, education, workshops } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

export function AchievementsLedger() {
  const { ref, visible } = useRevealWipe<HTMLElement>()

  return (
    <section
      id="achievements"
      ref={ref}
      className={`border-b border-[#2E1D1B] py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex items-baseline justify-between border-b border-[#2E1D1B] pb-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#C97A4B] tabular-nums">
              04
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#EFE6DC]">
              Ledger &amp; Recognition
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8B8AA]">
            PAPERS · AWARDS · EDUCATION
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Achievements & Papers */}
          <div className="lg:col-span-7 border border-[#2E1D1B] bg-[#231615]/50">
            <div className="border-b border-[#2E1D1B] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C97A4B]">
              COMPETITIONS &amp; PUBLICATIONS
            </div>
            <div className="divide-y divide-[#2E1D1B]">
              {achievements.map((item, idx) => (
                <div key={item.title} className="flex gap-4 p-4 sm:p-5">
                  <span className="font-mono text-xs text-[#C97A4B] tabular-nums pt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#EFE6DC]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#C8B8AA]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education, Workshops, Certifications */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border border-[#2E1D1B] bg-[#231615]/60 p-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C97A4B]">
                EDUCATION
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#EFE6DC]">
                {education.degree}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-[#C97A4B]">{education.field}</p>
              <p className="mt-2 text-sm text-[#EFE6DC]">{education.institution}</p>
              <p className="text-xs text-[#C8B8AA]">{education.location}</p>
            </div>

            <div className="border border-[#2E1D1B] bg-[#231615]/60 p-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C97A4B]">
                WORKSHOPS &amp; MENTORSHIP
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#C8B8AA]">
                {workshops.map((w) => (
                  <li key={w} className="border-l border-[#8C1D2B] pl-3">
                    {w}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#2E1D1B] bg-[#231615]/60 p-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C97A4B]">
                CERTIFICATIONS
              </div>
              <ul className="mt-3 space-y-2 font-mono text-xs text-[#EFE6DC]">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C97A4B]" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

