import { useScrollProgress } from '../hooks/useLabMotion'

export function ScrollTraceRail() {
  const progress = useScrollProgress()
  const pct = Math.round(progress * 100)

  return (
    <aside
      aria-hidden="true"
      className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-2 pointer-events-none select-none"
    >
      <span className="font-mono text-[10px] tracking-[0.2em] text-[#C8B8AA] tabular-nums">
        {String(pct).padStart(2, '0')}%
      </span>

      <div className="relative w-[2px] h-40 bg-[#2E1D1B]">
        <div
          className="absolute top-0 left-0 w-full bg-[#C97A4B] transition-[height] duration-75"
          style={{ height: `${pct}%` }}
        />
        <div
          className="absolute -left-[3px] w-2 h-2 rounded-full bg-[#8C1D2B] border border-[#C97A4B]"
          style={{ top: `calc(${pct}% - 4px)` }}
        />
      </div>

      <span className="font-mono text-[9px] tracking-[0.22em] text-[#C8B8AA]/70 uppercase [writing-mode:vertical-rl]">
        TRACE
      </span>
    </aside>
  )
}

