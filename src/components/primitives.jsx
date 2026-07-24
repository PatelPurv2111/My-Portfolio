import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useMotionValue, useSpring, animate, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/* ---------- Reveal: fade + slide in on scroll ---------- */
export function Reveal({ children, delay = 0, y = 26, className = '', as = 'div' }) {
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </M>
  )
}

/* ---------- BlurText: word-by-word blur reveal (OriginKit signature) ---------- */
export function BlurText({ text, className = '', delay = 0, stagger = 0.06, el = 'span' }) {
  const words = text.split(' ')
  const El = motion[el] || motion.span
  return (
    <El
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      style={{ display: 'inline' }}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
          variants={{
            hidden: { opacity: 0, y: '0.35em', filter: 'blur(10px)' },
            show: { opacity: 1, y: '0em', filter: 'blur(0px)', transition: { duration: 0.6, ease: EASE } },
          }}
        >
          {w}&nbsp;
        </motion.span>
      ))}
    </El>
  )
}

/* ---------- SpotlightCard: mouse-follow glow + subtle 3D tilt ---------- */
export function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const rx = useSpring(0, { stiffness: 150, damping: 18 })
  const ry = useSpring(0, { stiffness: 150, damping: 18 })
  const [glow, setGlow] = useState({ x: '50%', y: '0%', o: 0 })

  const onMove = (e) => {
    if (reduce) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 6)
    rx.set((0.5 - py) * 6)
    setGlow({ x: px * 100 + '%', y: py * 100 + '%', o: 1 })
  }
  const onLeave = () => { rx.set(0); ry.set(0); setGlow((g) => ({ ...g, o: 0 })) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.o,
          background: `radial-gradient(340px circle at ${glow.x} ${glow.y}, color-mix(in oklab, var(--accent) 16%, transparent), transparent 60%)`,
        }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  )
}

/* ---------- Magnetic: element drifts toward cursor ---------- */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  const onMove = (e) => {
    if (reduce) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  return (
    <motion.span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{ x, y, display: 'inline-block' }}
      className={className}
    >
      {children}
    </motion.span>
  )
}

/* ---------- CountUp: animate a number when it enters view ---------- */
export function CountUp({ value, suffix = '', className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [val, setVal] = useState(0)
  const num = parseFloat(value)
  useEffect(() => {
    if (!inView || isNaN(num)) return
    const controls = animate(0, num, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => setVal(v),
    })
    return () => controls.stop()
  }, [inView, num])
  const display = isNaN(num) ? value : Math.round(val).toString()
  return <span ref={ref} className={className}>{display}{suffix}</span>
}

/* ---------- Aurora: animated gradient background ---------- */
export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora aurora--1" />
      <div className="aurora aurora--2" />
      <div className="aurora aurora--3" />
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'radial-gradient(color-mix(in oklab, var(--line2) 60%, transparent) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse at 50% 0%, #000 0%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, #000 0%, transparent 75%)',
        }}
      />
    </div>
  )
}

/* ---------- ScrambleText: decrypt heading when it enters view ---------- */
const SCRAMBLE_CHARS = '!<>-_\\/[]{}—=+*^?#'
export function ScrambleText({ text, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (!inView) return
    if (reduce) { setOut(text); return }
    const letters = [...text]
    const cyclesPer = 3
    const total = letters.length * cyclesPer
    let frame = 0
    let raf
    const step = () => {
      const s = letters
        .map((ch, i) => {
          if (!ch.trim()) return ch
          if (frame / cyclesPer > i) return ch
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        })
        .join('')
      setOut(s)
      frame++
      if (frame <= total) raf = requestAnimationFrame(step)
      else setOut(text)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, text, reduce])

  return <span ref={ref} className={className}>{out}</span>
}

/* ---------- DotGrid: animated dotted background for a section ---------- */
export function DotGrid() {
  return <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
}

/* ---------- Meteors: shooting-star streaks ---------- */
export function Meteors({ count = 16 }) {
  // deterministic-ish spread so it doesn't reshuffle every render
  const items = Array.from({ length: count }, (_, i) => ({
    left: (i / count) * 120 - 10, // spread across (and past) the width
    top: ((i * 37) % 40) - 20,
    delay: (i * 0.7) % 6,
    duration: 3 + ((i * 1.3) % 5),
  }))
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((m, i) => (
        <span
          key={i}
          className="meteor"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ---------- Marquee: infinite scrolling row ---------- */
export function Marquee({ items, className = '' }) {
  return (
    <div className={`marquee ${className}`} aria-hidden>
      <div className="marquee__track">
        {[...items, ...items].map((it, i) => (
          <span key={i} className="marquee__item">
            <span className="font-display uppercase">{it}</span>
            <i className="text-accent not-italic">✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}
