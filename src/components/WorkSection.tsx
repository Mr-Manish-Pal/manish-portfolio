import { useState } from 'react'
import { ArrowUpRight, Cpu } from 'lucide-react'
import { projects, type Project, type ProjectFilter } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

const FILTERS: Array<'All' | ProjectFilter> = ['All', 'Embedded', 'Firmware', 'IoT', 'Hardware']

type WorkSectionProps = {
  onSelectProject: (project: Project) => void
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectFilter>('All')
  const { ref, visible } = useRevealWipe<HTMLElement>()

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filters.includes(activeFilter))

  return (
    <section
      id="work"
      ref={ref}
      className={`border-b border-[#9B2442]/15 py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#9B2442]/15 pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9B2442]">
              01 // SELECTED BUILDS
            </span>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-semibold text-[#260D14]">
              Hardware &amp; Firmware Work
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`gloss-btn rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] ${
                  activeFilter === filter
                    ? 'bg-[#9B2442] text-[#FCF7F8] shadow-sm'
                    : 'border border-[#9B2442]/20 bg-[#FCF7F8] text-[#5A313D] hover:text-[#260D14]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="gloss-card group flex flex-col justify-between rounded-3xl p-6 text-left focus:outline-none"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#9B2442] tabular-nums">
                    {project.number}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                      project.status === 'Completed'
                        ? 'bg-[#EFE0E5] text-[#9B2442]'
                        : project.status === 'In Progress'
                          ? 'bg-[#9B2442]/10 text-[#C43B5C]'
                          : 'bg-[#F7ECEF] text-[#5A313D]'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#260D14] group-hover:text-[#9B2442] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A313D]">
                  {project.category}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#5A313D]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#9B2442]/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1 rounded-full border border-[#9B2442]/15 bg-[#F7ECEF] px-2.5 py-0.5 font-mono text-[10px] text-[#260D14]"
                    >
                      <Cpu className="h-2.5 w-2.5 text-[#9B2442]" />
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B2442]">
                  <span>Open Dossier</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

