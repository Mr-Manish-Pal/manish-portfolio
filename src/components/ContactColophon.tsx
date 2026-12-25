import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import { profile, socialLinks } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

export function ContactColophon() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null)
  const { ref, visible } = useRevealWipe<HTMLElement>()

  const copyValue = async (type: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(type)
      window.setTimeout(() => setCopied(null), 1800)
    } catch {
      // Fallback: no-op if clipboard is restricted
    }
  }

  return (
    <footer
      id="contact"
      ref={ref}
      className={`bg-[#120D0E] py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex items-baseline justify-between border-b border-[#2E1D1B] pb-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#C97A4B] tabular-nums">
              05
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#EFE6DC]">
              Bench Contact &amp; Colophon
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8B8AA]">
            OPEN FOR INTERNSHIPS &amp; HARDWARE COLLABS
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-serif italic text-3xl sm:text-4xl leading-snug text-[#EFE6DC]">
              Need someone who can trace a fault from the PCB to the firmware?
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C8B8AA]">
              Reach out directly for embedded systems internships, hardware prototyping, or
              technical workshops.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${socialLinks.email}`}
                className="stamp-btn inline-flex items-center gap-2 border border-[#8C1D2B] bg-[#8C1D2B] px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#EFE6DC] hover:bg-[#5E121C]"
              >
                <Mail className="h-4 w-4" />
                {socialLinks.email}
              </a>

              <button
                type="button"
                onClick={() => copyValue('email', socialLinks.email)}
                className="stamp-btn inline-flex items-center gap-2 border border-[#2E1D1B] bg-[#231615] px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#C8B8AA] hover:border-[#C97A4B] hover:text-[#EFE6DC]"
              >
                {copied === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#C97A4B]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => copyValue('phone', socialLinks.phone)}
                className="stamp-btn inline-flex items-center gap-2 border border-[#2E1D1B] bg-[#231615] px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#C8B8AA] hover:border-[#C97A4B] hover:text-[#EFE6DC]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C97A4B]" />
                {copied === 'phone' ? 'Copied' : socialLinks.phone}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#2E1D1B] bg-[#231615]/60 p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C97A4B]">
                EXTERNAL LINKS
              </div>
              <div className="mt-4 flex flex-col divide-y divide-[#2E1D1B] border-y border-[#2E1D1B]">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#EFE6DC] hover:text-[#C97A4B]"
                >
                  <span>GitHub · Mr-Manish-Pal</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#EFE6DC] hover:text-[#C97A4B]"
                >
                  <span>LinkedIn · Manish Pal</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {socialLinks.resumeAvailable && (
                  <a
                    href={socialLinks.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#EFE6DC] hover:text-[#C97A4B]"
                  >
                    <span>Resume PDF</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B8AA] flex flex-wrap items-center justify-between gap-2">
              <span>{profile.name} · {profile.location}</span>
              <span>LAB MONOGRAPH // 2026</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

