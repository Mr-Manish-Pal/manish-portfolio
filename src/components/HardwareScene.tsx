import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export default function HardwareScene() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [wireframe, setWireframe] = useState(false)
  const [autoSpin, setAutoSpin] = useState(true)

  const wireframeRef = useRef(wireframe)
  const autoSpinRef = useRef(autoSpin)

  useEffect(() => {
    wireframeRef.current = wireframe
  }, [wireframe])

  useEffect(() => {
    autoSpinRef.current = autoSpin
  }, [autoSpin])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || 420
    const height = container.clientHeight || 340

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#3D0B17')

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
    camera.position.set(0, 2.2, 4.3)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Glossy studio lighting on deep burgundy stage
    const ambient = new THREE.AmbientLight('#F2C8D2', 0.65)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight('#FDF2F4', 1.65)
    keyLight.position.set(3, 5, 4)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight('#E85D7D', 1.35)
    rimLight.position.set(-4, 2, -3)
    scene.add(rimLight)

    const rig = new THREE.Group()
    scene.add(rig)

    // Glossy lacquered burgundy PCB substrate
    const pcbGeo = new THREE.BoxGeometry(2.8, 0.12, 1.9)
    const pcbMat = new THREE.MeshStandardMaterial({
      color: '#8F1D3A',
      roughness: 0.22,
      metalness: 0.25,
    })
    const pcb = new THREE.Mesh(pcbGeo, pcbMat)
    rig.add(pcb)

    // Rose-gold edge frame
    const edges = new THREE.EdgesGeometry(pcbGeo)
    const edgeMat = new THREE.LineBasicMaterial({ color: '#F2C8D2' })
    rig.add(new THREE.LineSegments(edges, edgeMat))

    // Deep plum MCU package
    const mcuGeo = new THREE.BoxGeometry(0.76, 0.14, 0.76)
    const mcuMat = new THREE.MeshStandardMaterial({
      color: '#1F060C',
      roughness: 0.28,
      metalness: 0.4,
    })
    const mcu = new THREE.Mesh(mcuGeo, mcuMat)
    mcu.position.set(0, 0.13, 0)
    rig.add(mcu)

    // Champagne rose-gold pins
    const pinGeo = new THREE.BoxGeometry(0.06, 0.05, 0.14)
    const pinMat = new THREE.MeshStandardMaterial({
      color: '#F2C8D2',
      roughness: 0.2,
      metalness: 0.8,
    })
    for (let i = -3; i <= 3; i++) {
      const pTop = new THREE.Mesh(pinGeo, pinMat)
      pTop.position.set(i * 0.1, 0.09, -0.44)
      rig.add(pTop)

      const pBottom = new THREE.Mesh(pinGeo, pinMat)
      pBottom.position.set(i * 0.1, 0.09, 0.44)
      rig.add(pBottom)
    }

    // Ivory-rose trace lines
    const traceMat = new THREE.LineBasicMaterial({ color: '#FDF2F4' })
    const tracePaths = [
      [new THREE.Vector3(-0.4, 0.07, 0), new THREE.Vector3(-1.1, 0.07, 0), new THREE.Vector3(-1.1, 0.07, 0.6)],
      [new THREE.Vector3(0.4, 0.07, 0.1), new THREE.Vector3(1.1, 0.07, 0.1), new THREE.Vector3(1.1, 0.07, -0.55)],
      [new THREE.Vector3(0, 0.07, -0.45), new THREE.Vector3(0, 0.07, -0.8)],
    ]
    tracePaths.forEach((pts) => {
      const g = new THREE.BufferGeometry().setFromPoints(pts)
      rig.add(new THREE.Line(g, traceMat))
    })

    let targetRotX = 0.28
    let targetRotY = -0.38

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      targetRotY = nx * 0.75
      targetRotX = 0.28 + ny * 0.35
    }

    container.addEventListener('pointermove', onPointerMove)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || 420
      const h = container.clientHeight || 340
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      pcbMat.wireframe = wireframeRef.current
      mcuMat.wireframe = wireframeRef.current

      if (autoSpinRef.current) {
        rig.rotation.y += 0.005
      } else {
        rig.rotation.y += (targetRotY - rig.rotation.y) * 0.08
      }
      rig.rotation.x += (targetRotX - rig.rotation.x) * 0.08
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      container.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="relative h-[340px] sm:h-[380px] w-full">
      <div ref={containerRef} className="h-full w-full cursor-crosshair" />
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-[#F2C8D2]/25 bg-[#3A0A15]/85 px-3 py-2 backdrop-blur-md">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E6C6CE]">
          GLOSSY BURGUNDY PCB
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            className="gloss-btn rounded-full border border-[#F2C8D2]/30 bg-[#5D1426] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FDF2F4] hover:border-[#F2C8D2]"
          >
            {wireframe ? 'Solid' : 'Wireframe'}
          </button>
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className="gloss-btn rounded-full bg-[#F2C8D2] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3A0A15]"
          >
            {autoSpin ? 'Pointer' : 'Auto'}
          </button>
        </div>
      </div>
    </div>
  )
}
