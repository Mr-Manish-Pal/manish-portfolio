import { achievements, certifications, education, workshops } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

export function AchievementsSection() {
  const { ref, visible } = useRevealWipe<HTMLElement>()

  return (
    <section
      id="achievements"
      ref={ref}
      className={`border-b border-[#9B2442]/15 bg-[#EFE0E5]/55 py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 border-b border-[#9B2442]/15 pb-5">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9B2442]">
            04 // LEDGER &amp; RECOGNITION
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-semibold text-[#260D14]">
            Papers, Competitions &amp; Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 gloss-card rounded-3xl overflow-hidden">
            <div className="border-b border-[#9B2442]/15 bg-[#FCF7F8] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B2442]">
              ACHIEVEMENTS &amp; PUBLICATIONS
            </div>
            <div className="divide-y divide-[#9B2442]/12">
              {achievements.map((item, idx) => (
                <div key={item.title} className="flex gap-4 px-6 py-4">
                  <span className="font-mono text-xs font-semibold text-[#9B2442] tabular-nums pt-1">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#260D14]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5A313D]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="gloss-card rounded-3xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B2442]">
                EDUCATION
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#260D14]">
                {education.degree}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-[#9B2442]">{education.field}</p>
              <p className="mt-2 text-sm font-medium text-[#260D14]">{education.institution}</p>
              <p className="text-xs text-[#5A313D]">{education.location}</p>
            </div>

            <div className="gloss-card rounded-3xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B2442]">
                WORKSHOPS &amp; LEADERSHIP
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#5A313D]">
                {workshops.map((w) => (
                  <li key={w} className="border-l-2 border-[#9B2442] pl-3">
                    {w}
                  </li>
                ))}
              </ul>
            </div>

            <div className="gloss-card rounded-3xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B2442]">
                CERTIFICATIONS
              </div>
              <ul className="mt-3 space-y-2 font-mono text-xs text-[#260D14]">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B2442]" />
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

