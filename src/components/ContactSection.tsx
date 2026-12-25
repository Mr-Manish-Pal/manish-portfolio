import { useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from 'lucide-react'
import { profile, socialLinks } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

export function ContactSection() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null)
  const { ref, visible } = useRevealWipe<HTMLElement>()

  const copyValue = async (type: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(type)
      window.setTimeout(() => setCopied(null), 2000)
    } catch {
      // Ignore clipboard restrictions
    }
  }

  return (
    <footer
      id="contact"
      ref={ref}
      className={`py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="gloss-card rounded-3xl p-7 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9B2442]">
                05 // CONTACT &amp; COLOPHON
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#260D14]">
                Let’s build &amp; debug something real.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A313D]">
                Open to embedded systems internships, hardware prototyping collaborations, and
                technical workshops.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="gloss-btn inline-flex items-center gap-2 rounded-full bg-[#9B2442] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#FCF7F8] hover:bg-[#C43B5C]"
                >
                  <Mail className="h-4 w-4" />
                  {socialLinks.email}
                </a>

                <button
                  type="button"
                  onClick={() => copyValue('email', socialLinks.email)}
                  className="gloss-btn inline-flex items-center gap-2 rounded-full border border-[#9B2442]/25 bg-[#F7ECEF] px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#260D14] hover:border-[#9B2442]"
                >
                  {copied === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#9B2442]" />
                      Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#9B2442]" />
                      Copy Email
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyValue('phone', socialLinks.phone)}
                  className="gloss-btn inline-flex items-center gap-2 rounded-full border border-[#9B2442]/25 bg-[#F7ECEF] px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#260D14] hover:border-[#9B2442]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#9B2442]" />
                  {copied === 'phone' ? 'Copied Phone' : socialLinks.phone}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#9B2442]/15 bg-[#F7ECEF] p-5 sm:p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B2442]">
                DIRECT LINKS
              </div>
              <div className="mt-3 divide-y divide-[#9B2442]/12">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#260D14] hover:text-[#9B2442]"
                >
                  <span>GitHub · Mr-Manish-Pal</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#260D14] hover:text-[#9B2442]"
                >
                  <span>LinkedIn · Manish Pal</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {socialLinks.resumeAvailable && (
                  <a
                    href={socialLinks.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#260D14] hover:text-[#9B2442]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-[#9B2442]" />
                      Resume PDF
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#9B2442]/15 pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A313D]">
            <span>{profile.name} · {profile.location}</span>
            <span>HARDWARE MONOGRAPH · 2026</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

