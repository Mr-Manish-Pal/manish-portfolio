import { useScrollProgress } from '../hooks/useLabMotion'

export function SignalProgressBar() {
  const progress = useScrollProgress()
  const pct = Math.round(progress * 100)

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#EFE0E5]/70 pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#9B2442] via-[#C43B5C] to-[#E6B3BE] transition-[width] duration-75"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

