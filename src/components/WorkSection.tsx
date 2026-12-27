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
      className={`border-b border-[#F2C8D2]/15 py-16 sm:py-24 reveal-wipe ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#F2C8D2]/15 pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F2C8D2]">
              01 // SELECTED BUILDS
            </span>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-semibold text-[#FDF2F4]">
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
                    ? 'bg-[#F2C8D2] text-[#3A0A15] font-semibold shadow-sm'
                    : 'border border-[#F2C8D2]/25 bg-[#3A0A15]/60 text-[#E6C6CE] hover:text-[#FDF2F4] hover:border-[#F2C8D2]/50'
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
                  <span className="font-mono text-xs font-semibold text-[#F2C8D2] tabular-nums">
                    {project.number}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                      project.status === 'Completed'
                        ? 'border border-[#F2C8D2]/30 bg-[#3A0A15]/70 text-[#F2C8D2]'
                        : project.status === 'In Progress'
                          ? 'border border-[#E85D7D]/45 bg-[#8F1D3A]/60 text-[#FDF2F4]'
                          : 'border border-[#F2C8D2]/15 bg-[#3A0A15]/45 text-[#E6C6CE]'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#FDF2F4] group-hover:text-[#F2C8D2] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E6C6CE]">
                  {project.category}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#E6C6CE]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F2C8D2]/12">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1 rounded-full border border-[#F2C8D2]/20 bg-[#3A0A15]/65 px-2.5 py-0.5 font-mono text-[10px] text-[#FDF2F4]"
                    >
                      <Cpu className="h-2.5 w-2.5 text-[#E85D7D]" />
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2C8D2]">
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
