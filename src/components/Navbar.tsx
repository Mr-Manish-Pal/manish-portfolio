import { useMemo, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, socialLinks } from '../data/content'
import { useActiveSection } from '../hooks/useLabMotion'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const sectionIds = useMemo(() => navItems.map((i) => i.id), [])
  const activeId = useActiveSection(sectionIds)

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6 gloss-glass">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[#FDF2F4] focus:outline-none"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#E85D7D] ring-4 ring-[#F2C8D2]/30 transition-transform group-hover:scale-110" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em]">
            MANISH PAL
          </span>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-[#E6C6CE]">
            // ECE
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1.5" aria-label="Primary">
          {navItems.map((item, idx) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                  isActive
                    ? 'bg-[#F2C8D2] text-[#3A0A15] font-semibold shadow-sm'
                    : 'text-[#E6C6CE] hover:bg-[#FFFFFF]/10 hover:text-[#FDF2F4]'
                }`}
              >
                <span className={isActive ? 'text-[#8F1D3A] mr-1.5' : 'text-[#F2C8D2] mr-1.5'}>
                  0{idx + 1}
                </span>
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          {socialLinks.resumeAvailable && (
            <a
              href={socialLinks.resume}
              target="_blank"
              rel="noreferrer"
              className="gloss-btn inline-flex items-center gap-1.5 rounded-full border border-[#F2C8D2]/40 bg-[#8F1D3A] px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FDF2F4] hover:bg-[#B02548]"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5 text-[#F2C8D2]" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="md:hidden gloss-btn rounded-xl border border-[#F2C8D2]/25 bg-[#3A0A15]/70 p-2 text-[#FDF2F4]"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mx-auto mt-2 max-w-7xl rounded-2xl p-4 gloss-glass">
          <div className="flex flex-col gap-2">
            {navItems.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-[#FDF2F4] hover:bg-[#FFFFFF]/10"
              >
                <span>
                  <span className="text-[#F2C8D2] mr-2">0{idx + 1}</span>
                  {item.label}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#E6C6CE]" />
              </a>
            ))}
            {socialLinks.resumeAvailable && (
              <a
                href={socialLinks.resume}
                target="_blank"
                rel="noreferrer"
                className="gloss-btn mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#F2C8D2]/35 bg-[#8F1D3A] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#FDF2F4]"
              >
                Open Resume PDF
                <ArrowUpRight className="h-4 w-4 text-[#F2C8D2]" />
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
