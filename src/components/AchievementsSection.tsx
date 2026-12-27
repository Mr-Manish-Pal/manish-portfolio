import { achievements, certifications, education, workshops } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

export function AchievementsSection() {
  const { ref, visible } = useRevealWipe<HTMLElement>()

  return (
    <section
      id="achievements"
      ref={ref}
      className={`border-b border-[#F2C8D2]/15 bg-[#3D0B17]/80 py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 border-b border-[#F2C8D2]/15 pb-5">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F2C8D2]">
            04 // LEDGER &amp; RECOGNITION
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-semibold text-[#FDF2F4]">
            Papers, Competitions &amp; Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 gloss-card rounded-3xl overflow-hidden">
            <div className="border-b border-[#F2C8D2]/15 bg-[#3A0A15]/65 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2C8D2]">
              ACHIEVEMENTS &amp; PUBLICATIONS
            </div>
            <div className="divide-y divide-[#F2C8D2]/12">
              {achievements.map((item, idx) => (
                <div key={item.title} className="flex gap-4 px-6 py-4">
                  <span className="font-mono text-xs font-semibold text-[#F2C8D2] tabular-nums pt-1">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#FDF2F4]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#E6C6CE]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="gloss-card rounded-3xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2C8D2]">
                EDUCATION
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#FDF2F4]">
                {education.degree}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-[#F2C8D2]">{education.field}</p>
              <p className="mt-2 text-sm font-medium text-[#FDF2F4]">{education.institution}</p>
              <p className="text-xs text-[#E6C6CE]">{education.location}</p>
            </div>

            <div className="gloss-card rounded-3xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2C8D2]">
                WORKSHOPS &amp; LEADERSHIP
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#E6C6CE]">
                {workshops.map((w) => (
                  <li key={w} className="border-l-2 border-[#E85D7D] pl-3">
                    {w}
                  </li>
                ))}
              </ul>
            </div>

            <div className="gloss-card rounded-3xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2C8D2]">
                CERTIFICATIONS
              </div>
              <ul className="mt-3 space-y-2 font-mono text-xs text-[#FDF2F4]">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2C8D2]" />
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
