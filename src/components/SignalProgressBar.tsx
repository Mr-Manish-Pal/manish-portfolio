import { useScrollProgress } from '../hooks/useLabMotion'

export function SignalProgressBar() {
  const progress = useScrollProgress()
  const pct = Math.round(progress * 100)

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#3A0A15]/80 pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#8F1D3A] via-[#E85D7D] to-[#F2C8D2] transition-[width] duration-75"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
