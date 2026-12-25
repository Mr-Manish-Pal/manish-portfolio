import { useEffect, useRef, useState } from 'react'

export function MagneticReticle() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || reduced) return

    setEnabled(true)

    let targetX = -100
    let targetY = -100
    let currentX = -100
    let currentY = -100
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      const target = e.target as HTMLElement | null
      const interactive = target?.closest('a, button, [role="tab"]')
      setActive(Boolean(interactive))
    }

    const loop = () => {
      currentX += (targetX - currentX) * 0.18
      currentY += (targetY - currentY) * 0.18
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 rounded-full border transition-[width,height,border-color,background-color] duration-150 ${
        active
          ? 'h-9 w-9 border-[#9B2442] bg-[#9B2442]/10'
          : 'h-5 w-5 border-[#9B2442]/45 bg-transparent'
      }`}
    />
  )
}

