import { useEffect } from 'react'
import { X, ArrowUpRight, Wrench, Cpu, AlertTriangle, CheckCircle2 } from 'lucide-react'
import type { Project } from '../data/content'

type ProjectDossierModalProps = {
  project: Project | null
  onClose: () => void
}

export function ProjectDossierModal({ project, onClose }: ProjectDossierModalProps) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#120D0E]/85 p-4 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#8C1D2B] bg-[#120D0E] text-[#EFE6DC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#2E1D1B] bg-[#231615] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold text-[#C97A4B] tabular-nums">
              DOSSIER // {project.number}
            </span>
            <span className="border border-[#8C1D2B] bg-[#5E121C]/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]">
              {project.status}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="stamp-btn border border-[#2E1D1B] bg-[#120D0E] p-1.5 text-[#C8B8AA] hover:border-[#C97A4B] hover:text-[#EFE6DC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-5 sm:p-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C97A4B]">
              {project.category}
            </p>
            <h2 id="dossier-title" className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#EFE6DC]">
              {project.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#C8B8AA]">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="border border-[#2E1D1B] bg-[#231615]/60 p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C97A4B]">
                <Wrench className="h-3.5 w-3.5" />
                PROBLEM STATEMENT
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#EFE6DC]">{project.problem}</p>
            </div>

            <div className="border border-[#2E1D1B] bg-[#231615]/60 p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C97A4B]">
                <Cpu className="h-3.5 w-3.5" />
                APPROACH &amp; ARCHITECTURE
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#EFE6DC]">{project.approach}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="border border-[#2E1D1B] p-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8B8AA]">
                HARDWARE BILL
              </div>
              <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[#EFE6DC]">
                {project.hardware.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#C97A4B]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#2E1D1B] p-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8B8AA]">
                FIRMWARE &amp; SOFTWARE
              </div>
              <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[#EFE6DC]">
                {project.software.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#8C1D2B]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border border-[#2E1D1B] bg-[#231615]/40 p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C97A4B]">
              <AlertTriangle className="h-3.5 w-3.5" />
              FAILURE &amp; DEBUG LOG
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#C8B8AA]">
              {project.challenges.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>

          <div className="border-l-2 border-[#C97A4B] bg-[#5E121C]/25 p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C97A4B]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              VERIFIED OUTCOME
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#EFE6DC]">{project.outcome}</p>
            <p className="mt-2 font-mono text-[11px] text-[#C8B8AA]">
              NEXT: {project.future}
            </p>
          </div>

          {project.github && (
            <div className="pt-2">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="stamp-btn inline-flex items-center gap-2 border border-[#8C1D2B] bg-[#8C1D2B] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#EFE6DC] hover:bg-[#5E121C]"
              >
                View Repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

