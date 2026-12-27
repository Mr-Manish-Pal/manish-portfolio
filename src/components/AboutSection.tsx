import campusImg from '../assets/manish-campus.png'
import { experience, profile } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

export function AboutSection() {
  const { ref, visible } = useRevealWipe<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className={`border-b border-[#F2C8D2]/15 bg-[#3D0B17]/80 py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 border-b border-[#F2C8D2]/15 pb-5">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F2C8D2]">
            02 // ABOUT &amp; PHILOSOPHY
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-semibold text-[#FDF2F4]">
            From Board-Level Repair to Firmware
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="gloss-card rounded-3xl p-6 sm:p-8 space-y-4 text-base sm:text-lg leading-relaxed text-[#E6C6CE]">
              <p className="text-[#FDF2F4] font-medium">{profile.about}</p>
              <p>{profile.aboutMore}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {experience.map((item) => (
                <div key={item.title} className="gloss-card rounded-2xl p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2C8D2]">
                      {item.duration}
                    </span>
                    <span className="font-mono text-[11px] text-[#E6C6CE]">{item.date}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#FDF2F4]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#E6C6CE]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="gloss-card rounded-3xl p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#3A0A15]">
                <img
                  src={campusImg}
                  alt="Manish Pal at Dewan VS Group of Engineering & Technology"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#26050D]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl border border-[#F2C8D2]/25 bg-[#3A0A15]/88 px-4 py-3 backdrop-blur-md">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2C8D2]">
                    FIELD NOTE // MEERUT
                  </div>
                  <p className="mt-0.5 font-serif italic text-base text-[#FDF2F4]">
                    Tracing faults from the PCB to the firmware.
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
