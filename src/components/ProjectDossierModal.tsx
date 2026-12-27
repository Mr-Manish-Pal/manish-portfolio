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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#22050C]/75 p-4 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#F2C8D2]/28 bg-[#430C19] text-[#FDF2F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#F2C8D2]/18 bg-[#430C19]/92 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[#F2C8D2] tabular-nums">
              DOSSIER // {project.number}
            </span>
            <span className="rounded-full border border-[#F2C8D2]/25 bg-[#5D1426] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2C8D2]">
              {project.status}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="gloss-btn rounded-full border border-[#F2C8D2]/25 bg-[#5D1426] p-1.5 text-[#E6C6CE] hover:text-[#FDF2F4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F2C8D2]">
              {project.category}
            </p>
            <h2 id="dossier-title" className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#FDF2F4]">
              {project.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E6C6CE]">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#F2C8D2]/18 bg-[#3A0A15]/75 p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2C8D2]">
                <Wrench className="h-3.5 w-3.5 text-[#E85D7D]" />
                PROBLEM STATEMENT
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#FDF2F4]">{project.problem}</p>
            </div>

            <div className="rounded-2xl border border-[#F2C8D2]/18 bg-[#3A0A15]/75 p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2C8D2]">
                <Cpu className="h-3.5 w-3.5 text-[#E85D7D]" />
                ARCHITECTURE &amp; APPROACH
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#FDF2F4]">{project.approach}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#F2C8D2]/18 bg-[#5D1426]/40 p-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E6C6CE]">
                HARDWARE BILL
              </div>
              <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[#FDF2F4]">
                {project.hardware.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F2C8D2]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#F2C8D2]/18 bg-[#5D1426]/40 p-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E6C6CE]">
                FIRMWARE &amp; STACK
              </div>
              <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[#FDF2F4]">
                {project.software.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E85D7D]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#F2C8D2]/18 bg-[#3A0A15]/60 p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2C8D2]">
              <AlertTriangle className="h-3.5 w-3.5 text-[#E85D7D]" />
              DEBUGGING CHALLENGES &amp; NOTES
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#E6C6CE]">
              {project.challenges.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-l-4 border-[#F2C8D2] bg-[#5D1426]/70 p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2C8D2]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              VERIFIED OUTCOME
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#FDF2F4]">{project.outcome}</p>
            <p className="mt-2 font-mono text-[11px] text-[#E6C6CE]">
              NEXT: {project.future}
            </p>
          </div>

          {project.github && (
            <div className="pt-1">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="gloss-btn inline-flex items-center gap-2 rounded-full bg-[#FDF2F4] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#3A0A15] hover:bg-[#F2C8D2]"
              >
                View Repository
                <ArrowUpRight className="h-4 w-4 text-[#8F1D3A]" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
