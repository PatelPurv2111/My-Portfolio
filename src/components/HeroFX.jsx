import { useEffect, useRef } from 'react'

// Interactive particle-network hero background (OriginKit "Particles" style).
// Floating nodes drift, link to nearby nodes, and reach toward the cursor;
// a soft glow tracks the mouse. Theme-aware, canvas-only, no dependencies.
export default function HeroFX({ dark }) {
  const canvasRef = useRef(null)
  const darkRef = useRef(dark)
  darkRef.current = dark

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches

    let w = 0, h = 0, dpr = 1
    let particles = []
    const mouse = { x: -9999, y: -9999 }

    const COUNT = () => Math.min(96, Math.floor((w * h) / 13000))
    const LINK = 130
    const MOUSE_R = 190

    const rnd = (a, b) => a + Math.random() * (b - a)

    const seed = () => {
      particles = Array.from({ length: COUNT() }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: rnd(-0.25, 0.25),
        vy: rnd(-0.25, 0.25),
        r: rnd(0.8, 2.1),
      }))
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      w = rect.width; h = rect.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }

    window.addEventListener('resize', resize)
    if (fine) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerleave', onLeave)
    }
    resize()

    const palette = () =>
      darkRef.current
        ? { node: '125,211,252', node2: '167,139,250', line: '125,211,252' }
        : { node: '14,165,233', node2: '124,58,237', line: '14,165,233' }

    let raf
    const draw = () => {
      const c = palette()
      ctx.clearRect(0, 0, w, h)

      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1

        const dxm = mouse.x - p.x, dym = mouse.y - p.y
        const dm = Math.hypot(dxm, dym)
        if (dm < MOUSE_R) {
          const f = (1 - dm / MOUSE_R) * 0.6
          p.x += (dxm / dm) * f
          p.y += (dym / dm) * f
        }

        ctx.beginPath()
        ctx.fillStyle = `rgba(${c.node},0.7)`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${c.line},${(1 - d / LINK) * 0.18})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }

      if (mouse.x > -9999) {
        for (const p of particles) {
          const d = Math.hypot(mouse.x - p.x, mouse.y - p.y)
          if (d < MOUSE_R) {
            ctx.strokeStyle = `rgba(${c.node2},${(1 - d / MOUSE_R) * 0.35})`
            ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(p.x, p.y); ctx.stroke()
          }
        }
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, MOUSE_R)
        g.addColorStop(0, `rgba(${c.node2},0.10)`)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }

      if (!reduce) raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 -z-0 h-full w-full"
      style={{
        maskImage: 'radial-gradient(120% 100% at 70% 30%, #000 40%, transparent 85%)',
        WebkitMaskImage: 'radial-gradient(120% 100% at 70% 30%, #000 40%, transparent 85%)',
      }}
    />
  )
}
