import { useEffect, useState } from 'react'

const SESSION_KEY = 'manish-lab-booted'

export function PreloaderCurtain() {
  const [phase, setPhase] = useState<'idle' | 'booting' | 'done'>('idle')

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done')
      return
    }
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') {
        setPhase('done')
        return
      }
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // Ignore storage restrictions
    }

    setPhase('booting')
    const timer = window.setTimeout(() => {
      setPhase('done')
    }, 950)

    return () => window.clearTimeout(timer)
  }, [])

  if (phase !== 'booting') return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#120D0E] p-6 sm:p-10 text-[#EFE6DC] border-b-2 border-[#8C1D2B]"
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8B8AA]">
        <span>BENCH // POWER-ON SELF TEST</span>
        <span className="text-[#C97A4B]">3.3V RAIL OK</span>
      </div>

      <div className="max-w-xl">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C97A4B] mb-3">
          OSC-01 // SIGNAL LOCK
        </div>
        <svg
          viewBox="0 0 420 64"
          className="w-full h-14 stroke-[#8C1D2B] fill-none"
          strokeWidth="2"
        >
          <path d="M0 32 L45 32 L58 10 L72 54 L86 20 L98 44 L112 32 L180 32 L194 8 L208 56 L222 18 L236 46 L250 32 L420 32" />
        </svg>
        <p className="mt-4 font-serif italic text-2xl sm:text-3xl text-[#EFE6DC]">
          Calibrating bench monograph…
        </p>
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8B8AA]">
        <span>MANISH PAL · ECE</span>
        <span>MEERUT, IN</span>
      </div>
    </div>
  )
}

