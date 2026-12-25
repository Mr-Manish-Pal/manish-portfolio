import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navItems, socialLinks } from '../data/content'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-[#2E1D1B] bg-[#120D0E]/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-[#EFE6DC] focus:outline-none"
        >
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#C97A4B] ring-2 ring-[#5E121C] group-hover:scale-125 transition-transform" />
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#EFE6DC]">
            MANISH PAL
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B8AA]">
            // LAB-01
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative font-mono text-xs uppercase tracking-[0.18em] text-[#C8B8AA] hover:text-[#EFE6DC] transition-all duration-200 hover:-skew-x-6"
            >
              <span className="text-[#C97A4B] mr-1.5 text-[10px]">
                0{idx + 1}
              </span>
              {item.label}
              <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#8C1D2B] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {socialLinks.resumeAvailable && (
            <a
              href={socialLinks.resume}
              target="_blank"
              rel="noreferrer"
              className="stamp-btn inline-flex items-center gap-1.5 border border-[#8C1D2B] bg-[#5E121C]/40 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#EFE6DC] hover:bg-[#8C1D2B]"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C97A4B]" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="md:hidden stamp-btn border border-[#2E1D1B] bg-[#231615] p-2 text-[#EFE6DC]"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#2E1D1B] bg-[#120D0E] px-5 py-5">
          <div className="flex flex-col gap-4">
            {navItems.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-[#2E1D1B]/70 pb-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#EFE6DC]"
              >
                <span>
                  <span className="text-[#C97A4B] mr-2">0{idx + 1}</span>
                  {item.label}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C8B8AA]" />
              </a>
            ))}
            {socialLinks.resumeAvailable && (
              <a
                href={socialLinks.resume}
                target="_blank"
                rel="noreferrer"
                className="stamp-btn mt-1 inline-flex items-center justify-center gap-2 border border-[#8C1D2B] bg-[#5E121C] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#EFE6DC]"
              >
                Open Resume PDF
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

