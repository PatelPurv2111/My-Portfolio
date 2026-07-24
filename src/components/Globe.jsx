import { useEffect, useRef } from 'react'

// 3D constellation globe on canvas — theme-aware, no dependencies.
export default function Globe({ dark }) {
  const canvasRef = useRef(null)
  const darkRef = useRef(dark)
  darkRef.current = dark

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches

    const N = 240
    const pts = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = golden * i
      pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r })
    }
    const edges = []
    const TH = 0.38
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, dz = pts[i].z - pts[j].z
        if (dx * dx + dy * dy + dz * dz < TH * TH) edges.push([i, j])
      }

    const THEMES = {
      dark: { n1: [167, 139, 250], n2: [125, 211, 252], line: [125, 211, 252], lineA: 0.22, nodeA: 0.9 },
      light: { n1: [124, 58, 237], n2: [14, 165, 233], line: [14, 165, 233], lineA: 0.3, nodeA: 0.9 },
    }

    let w = 0, h = 0, dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    window.addEventListener('resize', resize)
    resize()

    let targetX = 0, targetY = 0, rotX = -0.2, rotY = 0
    const onMove = (e) => {
      targetY = (e.clientX / window.innerWidth - 0.5) * 0.7
      targetX = (e.clientY / window.innerHeight - 0.5) * 0.5 - 0.2
    }
    if (fine) window.addEventListener('pointermove', onMove, { passive: true })

    const lerp = (a, b, t) => a + (b - a) * t
    const mix = (c1, c2, t) => `${(lerp(c1[0], c2[0], t)) | 0},${(lerp(c1[1], c2[1], t)) | 0},${(lerp(c1[2], c2[2], t)) | 0}`
    const P = new Array(N)
    let raf

    const draw = () => {
      const T = THEMES[darkRef.current ? 'dark' : 'light']
      const R = Math.min(w, h) * 0.46, cx = w / 2, cy = h / 2
      rotY += 0.0022
      rotX += (targetX - rotX) * 0.05
      const ry = rotY + targetY
      const cX = Math.cos(rotX), sX = Math.sin(rotX), cY = Math.cos(ry), sY = Math.sin(ry)
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < N; i++) {
        const p = pts[i]
        let x = p.x * cY - p.z * sY
        let z = p.x * sY + p.z * cY
        let y = p.y * cX - z * sX
        z = p.y * sX + z * cX
        const persp = 1.7 / (1.7 - z)
        P[i] = { sx: cx + x * R * persp, sy: cy + y * R * persp, z }
      }
      ctx.lineWidth = 1
      for (let k = 0; k < edges.length; k++) {
        const a = P[edges[k][0]], b = P[edges[k][1]]
        const d = ((a.z + b.z) / 2 + 1) / 2
        ctx.strokeStyle = `rgba(${T.line[0]},${T.line[1]},${T.line[2]},${T.lineA * (0.3 + d * 0.7)})`
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke()
      }
      const order = [...P.keys()].sort((i, j) => P[i].z - P[j].z)
      for (const i of order) {
        const q = P[i], d = (q.z + 1) / 2
        ctx.beginPath()
        ctx.fillStyle = `rgba(${mix(T.n1, T.n2, d)},${T.nodeA * (0.2 + d * 0.8)})`
        ctx.arc(q.sx, q.sy, 0.6 + d * 2.1, 0, Math.PI * 2); ctx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 m-auto h-full w-full"
      style={{
        maskImage: 'radial-gradient(circle at center, #000 45%, transparent 72%)',
        WebkitMaskImage: 'radial-gradient(circle at center, #000 45%, transparent 72%)',
      }}
    />
  )
}
