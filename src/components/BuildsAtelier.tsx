import { useState } from 'react'
import { ArrowUpRight, Cpu } from 'lucide-react'
import { projects, type Project, type ProjectFilter } from '../data/content'
import { useRevealWipe } from '../hooks/useLabMotion'

const FILTERS: Array<'All' | ProjectFilter> = [
  'All',
  'Embedded',
  'Firmware',
  'IoT',
  'Hardware',
]

type BuildsAtelierProps = {
  onSelectProject: (project: Project) => void
}

export function BuildsAtelier({ onSelectProject }: BuildsAtelierProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectFilter>('All')
  const { ref, visible } = useRevealWipe<HTMLElement>()

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filters.includes(activeFilter))

  return (
    <section
      id="projects"
      ref={ref}
      className={`border-b border-[#2E1D1B] py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#2E1D1B] pb-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#C97A4B] tabular-nums">
              02
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#EFE6DC]">
              Builds &amp; Prototypes
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by domain">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`stamp-btn border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] ${
                  activeFilter === filter
                    ? 'border-[#C97A4B] bg-[#8C1D2B] text-[#EFE6DC]'
                    : 'border-[#2E1D1B] bg-[#231615] text-[#C8B8AA] hover:border-[#C97A4B]/60'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#2E1D1B] border border-[#2E1D1B] bg-[#231615]/40">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group w-full text-left p-5 sm:p-6 transition-colors hover:bg-[#2E1D1B]/70 focus:outline-none focus:bg-[#2E1D1B]/70"
            >
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono text-sm font-semibold text-[#C97A4B] tabular-nums">
                    {project.number}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#EFE6DC] group-hover:text-[#C97A4B] transition-colors">
                        {project.title}
                      </h3>
                      <span
                        className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${
                          project.status === 'Completed'
                            ? 'border-[#C97A4B]/60 bg-[#5E121C]/50 text-[#EFE6DC]'
                            : project.status === 'In Progress'
                              ? 'border-[#C97A4B] bg-[#231615] text-[#C97A4B]'
                              : 'border-[#2E1D1B] bg-[#120D0E] text-[#C8B8AA]'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8B8AA]">
                      {project.category}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-[#C8B8AA]">
                    {project.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1 border border-[#2E1D1B] bg-[#120D0E] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8B8AA]"
                      >
                        <Cpu className="h-2.5 w-2.5 text-[#C97A4B]" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-2 flex items-center justify-start lg:justify-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#EFE6DC] group-hover:text-[#C97A4B]">
                    Dossier
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

