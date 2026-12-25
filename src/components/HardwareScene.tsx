import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export default function HardwareScene() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [wireframe, setWireframe] = useState(false)
  const [autoSpin, setAutoSpin] = useState(true)

  const wireframeRef = useRef(wireframe)
  const autoSpinRef = useRef(autoSpin)
  wireframeRef.current = wireframe
  autoSpinRef.current = autoSpin

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || 360
    const height = container.clientHeight || 300

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#120D0E')

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
    camera.position.set(0, 2.2, 4.4)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Matte lighting: warm copper key + oxblood fill
    const ambient = new THREE.AmbientLight('#EFE6DC', 0.45)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight('#C97A4B', 1.45)
    keyLight.position.set(3, 5, 4)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight('#8C1D2B', 1.1)
    rimLight.position.set(-4, 2, -3)
    scene.add(rimLight)

    // Rig group
    const rig = new THREE.Group()
    scene.add(rig)

    // Matte burgundy PCB substrate
    const pcbGeo = new THREE.BoxGeometry(2.8, 0.12, 1.9)
    const pcbMat = new THREE.MeshStandardMaterial({
      color: '#5E121C',
      roughness: 0.92,
      metalness: 0.08,
    })
    const pcb = new THREE.Mesh(pcbGeo, pcbMat)
    rig.add(pcb)

    // Copper edge trace frame
    const edges = new THREE.EdgesGeometry(pcbGeo)
    const edgeMat = new THREE.LineBasicMaterial({ color: '#C97A4B' })
    const pcbEdges = new THREE.LineSegments(edges, edgeMat)
    rig.add(pcbEdges)

    // Central MCU package (matte espresso/obsidian)
    const mcuGeo = new THREE.BoxGeometry(0.75, 0.14, 0.75)
    const mcuMat = new THREE.MeshStandardMaterial({
      color: '#231615',
      roughness: 0.88,
      metalness: 0.15,
    })
    const mcu = new THREE.Mesh(mcuGeo, mcuMat)
    mcu.position.set(0, 0.13, 0)
    rig.add(mcu)

    // Copper pins around MCU
    const pinGeo = new THREE.BoxGeometry(0.06, 0.05, 0.14)
    const pinMat = new THREE.MeshStandardMaterial({
      color: '#C97A4B',
      roughness: 0.65,
      metalness: 0.55,
    })
    for (let i = -3; i <= 3; i++) {
      const pTop = new THREE.Mesh(pinGeo, pinMat)
      pTop.position.set(i * 0.1, 0.09, -0.44)
      rig.add(pTop)

      const pBottom = new THREE.Mesh(pinGeo, pinMat)
      pBottom.position.set(i * 0.1, 0.09, 0.44)
      rig.add(pBottom)
    }

    // Copper trace lines on PCB
    const traceMat = new THREE.LineBasicMaterial({ color: '#C97A4B', transparent: true, opacity: 0.85 })
    const tracePaths = [
      [new THREE.Vector3(-0.4, 0.07, 0), new THREE.Vector3(-1.1, 0.07, 0), new THREE.Vector3(-1.1, 0.07, 0.6)],
      [new THREE.Vector3(0.4, 0.07, 0.1), new THREE.Vector3(1.1, 0.07, 0.1), new THREE.Vector3(1.1, 0.07, -0.55)],
      [new THREE.Vector3(0, 0.07, -0.45), new THREE.Vector3(0, 0.07, -0.8)],
    ]
    tracePaths.forEach((pts) => {
      const g = new THREE.BufferGeometry().setFromPoints(pts)
      rig.add(new THREE.Line(g, traceMat))
    })

    // Pointer tilt interaction
    let targetRotX = 0.25
    let targetRotY = -0.4

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      targetRotY = nx * 0.75
      targetRotX = 0.25 + ny * 0.35
    }

    container.addEventListener('pointermove', onPointerMove)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || 360
      const h = container.clientHeight || 300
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
        rig.rotation.y += 0.0045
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
    <div className="border border-[#2E1D1B] bg-[#120D0E]">
      <div className="flex items-center justify-between border-b border-[#2E1D1B] bg-[#231615] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B8AA]">
        <span>3D RIG // PCB_INSPECTOR</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            className={`stamp-btn border px-2 py-0.5 ${
              wireframe
                ? 'border-[#C97A4B] bg-[#5E121C] text-[#EFE6DC]'
                : 'border-[#2E1D1B] bg-[#120D0E] text-[#C8B8AA]'
            }`}
          >
            {wireframe ? 'TRACE: WIRE' : 'TRACE: SOLID'}
          </button>
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className={`stamp-btn border px-2 py-0.5 ${
              autoSpin
                ? 'border-[#C97A4B] bg-[#5E121C] text-[#EFE6DC]'
                : 'border-[#2E1D1B] bg-[#120D0E] text-[#C8B8AA]'
            }`}
          >
            {autoSpin ? 'ORBIT: AUTO' : 'ORBIT: POINTER'}
          </button>
        </div>
      </div>

      <div ref={containerRef} className="h-[280px] sm:h-[320px] w-full cursor-crosshair" />

      <div className="flex items-center justify-between border-t border-[#2E1D1B] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8B8AA]">
        <span>SUBSTRATE: MATTE OXBLOOD</span>
        <span className="text-[#C97A4B]">MOVE POINTER TO TILT</span>
      </div>
    </div>
  )
}
