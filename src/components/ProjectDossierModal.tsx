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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#260D14]/45 p-4 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#9B2442]/25 bg-[#FCF7F8] text-[#260D14] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#9B2442]/15 bg-[#FCF7F8]/90 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[#9B2442] tabular-nums">
              DOSSIER // {project.number}
            </span>
            <span className="rounded-full bg-[#EFE0E5] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9B2442]">
              {project.status}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="gloss-btn rounded-full border border-[#9B2442]/20 bg-[#F7ECEF] p-1.5 text-[#5A313D] hover:text-[#260D14]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9B2442]">
              {project.category}
            </p>
            <h2 id="dossier-title" className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#260D14]">
              {project.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5A313D]">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#9B2442]/15 bg-[#F7ECEF] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B2442]">
                <Wrench className="h-3.5 w-3.5" />
                PROBLEM STATEMENT
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#260D14]">{project.problem}</p>
            </div>

            <div className="rounded-2xl border border-[#9B2442]/15 bg-[#F7ECEF] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B2442]">
                <Cpu className="h-3.5 w-3.5" />
                ARCHITECTURE &amp; APPROACH
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#260D14]">{project.approach}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#9B2442]/15 p-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A313D]">
                HARDWARE BILL
              </div>
              <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[#260D14]">
                {project.hardware.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9B2442]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#9B2442]/15 p-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A313D]">
                FIRMWARE &amp; STACK
              </div>
              <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[#260D14]">
                {project.software.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C43B5C]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#9B2442]/15 bg-[#EFE0E5]/60 p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B2442]">
              <AlertTriangle className="h-3.5 w-3.5" />
              DEBUGGING CHALLENGES &amp; NOTES
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#5A313D]">
              {project.challenges.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-l-4 border-[#9B2442] bg-[#EFE0E5] p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B2442]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              VERIFIED OUTCOME
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#260D14]">{project.outcome}</p>
            <p className="mt-2 font-mono text-[11px] text-[#5A313D]">
              NEXT: {project.future}
            </p>
          </div>

          {project.github && (
            <div className="pt-1">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="gloss-btn inline-flex items-center gap-2 rounded-full bg-[#9B2442] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#FCF7F8] hover:bg-[#C43B5C]"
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
