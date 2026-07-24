import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring, useMotionValue, useTransform } from 'framer-motion'
import { useTheme } from './lib/useTheme'
import Globe from './components/Globe'
import HeroFX from './components/HeroFX'
import {
  Aurora, Reveal, BlurText, SpotlightCard, Magnetic, CountUp, Marquee, Meteors, ScrambleText, DotGrid,
} from './components/primitives'
import EncryptButton from './components/EncryptButton'
import { STATS, EXPERIENCE, EDUCATION, WORK, CAPABILITIES, STACK, PROCESS, MARQUEE, LINKS } from './data'

// theme-aware preset so the OriginKit Encrypt Button matches the site palette
const ENCRYPT = {
  fill: 'var(--fg)',
  textColor: 'var(--bg)',
  hoverTextColor: 'var(--bg)',
  sweepOptions: { color: 'var(--accent)', speed: 7, count: 2, width: 8 },
  paddingX: 28,
  paddingY: 14,
  rounded: 999,
  font: { fontFamily: 'Inter', fontWeight: 700, fontSize: 15, lineHeight: '1.2em', letterSpacing: '0.02em', textAlign: 'center' },
}

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
]

export default function App() {
  const [dark, toggleTheme] = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  // hero headline parallax
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(useTransform(mx, (v) => v * 16), { stiffness: 120, damping: 20 })
  const py = useSpring(useTransform(my, (v) => v * 16), { stiffness: 120, damping: 20 })
  const onHeroMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  return (
    <div className="relative min-h-screen">
      <Aurora />

      {/* scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[100] h-[3px] w-full origin-left bg-gradient-to-r from-accent to-accent2"
      />

      {/* NAV */}
      <nav className="sticky top-3.5 z-[90] mx-auto mt-3.5 flex max-w-[1080px] items-center justify-between gap-4 px-5">
        <a href="#top" className="pill inline-flex items-center gap-2 font-semibold">
          <span className="h-2 w-2 rounded-full bg-accent" /> Purv Patel
        </a>
        <div className="pill hidden items-center gap-1 !px-1.5 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active === n.href.slice(1) ? 'bg-bg text-fg' : 'text-dim hover:text-fg'
              }`}
            >
              {n.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-fg shadow-[var(--shadow)] transition-transform hover:rotate-[30deg]"
          >
            {dark ? '☀' : '☾'}
          </button>
          <a href="#contact" className="shine pill hidden items-center gap-2 !bg-fg !text-bg sm:inline-flex">
            Let's talk <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          </a>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface md:hidden"
          >
            <span className="text-lg">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="sticky top-16 z-[90] mx-auto max-w-[1080px] px-5 md:hidden">
          <div className="pill mt-2 flex flex-col !rounded-2xl !py-2">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-2.5 text-dim hover:text-fg">
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <main id="top" className="mx-auto max-w-[1080px] px-5">
        {/* HERO */}
        <header onPointerMove={onHeroMove} className="relative overflow-hidden pb-10 pt-16">
          <HeroFX dark={dark} />
          <motion.div style={{ x: px, y: py }} className="relative z-10">
            <Reveal as="p" className="mb-5 font-mono text-[13px] tracking-wide text-accent">
              ✦ AI &amp; Backend Engineer · Ahmedabad, India
            </Reveal>
            <h1 className="font-display text-[clamp(44px,9vw,118px)] uppercase leading-[0.92] tracking-[-0.02em]">
              <span className="block"><BlurText text="Building" /></span>
              <span className="block">
                <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
                  <BlurText text="intelligent" delay={0.15} />
                </span>{' '}
                <BlurText text="systems" delay={0.3} />
              </span>
              <span className="block"><BlurText text="&amp; secure backends" delay={0.4} /></span>
            </h1>
          </motion.div>
          <Reveal delay={0.5} className="relative z-10 mt-11 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-[440px] text-[17px] text-dim">
              I'm <strong className="text-fg">Purv Patel</strong> — I ship AI-driven products and
              high-performance REST APIs, from machine-learning models to OT/ICS cybersecurity
              software. Currently engineering at <strong className="text-fg">Defenxee</strong>.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <EncryptButton href={`mailto:${LINKS.email}`} label="GET IN TOUCH" {...ENCRYPT} />
              <Magnetic><a href={LINKS.resume} download className="btn">Résumé ↓</a></Magnetic>
            </div>
          </Reveal>
        </header>

        <div className="my-5"><Marquee items={MARQUEE} /></div>

        {/* ABOUT */}
        <section id="about" className="py-16">
          <div className="beam relative grid grid-cols-1 overflow-hidden rounded-lg border border-line bg-surface md:grid-cols-[1fr_1.5fr_1fr]">
            {[0, 33.333, 66.666, 100].map((l) =>
              [0, 100].map((t) => <Cross key={`${l}-${t}`} l={l} t={t} />),
            )}
            <div className="order-2 flex flex-col md:order-1 md:border-r md:border-line">
              {STATS.slice(0, 3).map((s, i) => <StatBlk key={i} {...s} border={i > 0} />)}
            </div>
            <div className="order-1 flex min-h-[400px] flex-col items-center justify-center p-8 text-center md:order-2 md:min-h-[460px]">
              <div className="absolute inset-0 z-0"><Globe dark={dark} /></div>
              <h2 className="relative z-10 font-display text-[clamp(48px,7vw,96px)] uppercase leading-[0.85]">ABOUT<br />ME</h2>
              <span className="relative z-10 mt-5 rounded-full border border-line bg-bg/70 px-4 py-1.5 text-[13px] text-dim backdrop-blur-sm">
                Let me introduce myself
              </span>
            </div>
            <div className="order-3 flex flex-col md:border-l md:border-line">
              {STATS.slice(3).map((s, i) => <StatBlk key={i} {...s} border={i > 0} />)}
            </div>
          </div>
          <Reveal as="p" className="mx-auto mt-9 max-w-[720px] text-center text-lg text-dim">
            I'm a Computer Science engineer focused on{' '}
            <strong className="text-fg">artificial intelligence, machine learning, and backend systems</strong>.
            My work spans the full lifecycle — analyzing complex datasets, building and deploying predictive
            models, and shipping production-grade backend services. Right now I develop Python backends for
            OT/ICS cybersecurity software at Defenxee.
          </Reveal>
        </section>

        {/* EXPERIENCE */}
        <Section id="experience" title="EXPERIENCE" tag="where i've worked">
          <div className="border-t border-line">
            {EXPERIENCE.map((e) => (
              <Reveal key={e.n}>
                <article className="grid grid-cols-1 gap-3 border-b border-line px-2 py-7 transition-colors hover:bg-card md:grid-cols-[1.1fr_0.9fr_1.4fr] md:gap-6">
                  <div className="flex items-baseline gap-3 text-[22px] font-semibold">
                    <span className="font-mono text-[13px] text-accent">{e.n}</span> {e.role}
                  </div>
                  <div className="font-mono text-[13px] text-faint">
                    <p>Company&nbsp; → &nbsp;{e.org}</p>
                    <p className="mt-1.5">Year&nbsp; → &nbsp;{e.year}</p>
                  </div>
                  <p className="text-[14.5px] text-dim">{e.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* EDUCATION */}
        <Section id="education" title="EDUCATION" tag="where i studied">
          <Reveal>
            <article className="beam relative overflow-hidden rounded-2xl border border-line bg-surface p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div>
                  <h3 className="text-[22px] font-semibold">{EDUCATION.degree}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{EDUCATION.school}</p>
                  <p className="mt-0.5 font-mono text-[13px] text-faint">{EDUCATION.location} · {EDUCATION.year}</p>
                </div>
                <div className="rounded-2xl border border-line bg-bg px-5 py-3 text-center">
                  <b className="block font-display text-[clamp(30px,4vw,46px)] leading-none">
                    {EDUCATION.gpa}<span className="text-[0.45em] text-faint">/{EDUCATION.scale}</span>
                  </b>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-faint">GPA</span>
                </div>
              </div>
              <p className="mt-6 font-mono text-[13px] text-faint">Relevant coursework</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {EDUCATION.coursework.map((c) => <Tag key={c}>{c}</Tag>)}
              </div>
            </article>
          </Reveal>
        </Section>

        {/* WORK */}
        <Section id="work" title="SELECTED WORK" tag="things i've built">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {WORK.map((w, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <SpotlightCard className="beam h-full rounded-2xl border border-line bg-surface p-6">
                  <div className="mb-3 flex items-baseline justify-between gap-3">
                    <h3 className="text-[19px] font-semibold">{w.title}</h3>
                    <span className="font-mono text-xs text-faint">{w.year}</span>
                  </div>
                  <p className="mb-4 text-[14.5px] text-dim">{w.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {w.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* CAPABILITIES accordion */}
        <Section id="services" title="WHAT I DO" tag="core capabilities">
          <Accordion items={CAPABILITIES} />
        </Section>

        {/* STACK */}
        <Section id="stack" title="MY STACK" tag="tools of the trade">
          <div className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 md:grid-cols-4">
            {STACK.map((s, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <div className="h-full border-b border-r border-line p-6 transition-colors hover:bg-card">
                  <b className="mb-1 block text-base font-semibold">{s.name}</b>
                  <span className="font-mono text-xs text-faint">{s.role}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* PROCESS */}
        <Section id="process" title="PROCESS" tag="how i work" bg>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PROCESS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-line bg-surface p-7">
                  <span className="font-mono text-[13px] text-accent">{p.n}</span>
                  <h3 className="my-3 font-display text-[26px] uppercase">{p.title}</h3>
                  <p className="text-[14.5px] text-dim">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* CONTACT */}
        <section id="contact" className="relative overflow-hidden py-24 text-center">
          <Meteors count={18} />
          <div className="relative z-10">
          <Reveal as="span" className="mb-4 inline-block font-mono text-[13px] text-accent">
            ✦ available for new opportunities
          </Reveal>
          <h2 className="font-display text-[clamp(70px,18vw,220px)] uppercase leading-[0.88]">LET'S<br />TALK</h2>
          <Reveal delay={0.1}>
            <a href={`mailto:${LINKS.email}`} className="mb-8 mt-6 inline-block border-b-2 border-transparent text-[clamp(18px,4vw,30px)] font-semibold transition-colors hover:border-accent hover:text-accent">
              {LINKS.email}
            </a>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <EncryptButton href={LINKS.resume} download label="DOWNLOAD RÉSUMÉ" {...ENCRYPT} />
              <Magnetic><a href={LINKS.github} target="_blank" rel="noopener" className="btn">GitHub</a></Magnetic>
              <Magnetic><a href={LINKS.linkedin} target="_blank" rel="noopener" className="btn">LinkedIn</a></Magnetic>
              <Magnetic><a href={`tel:${LINKS.phone.replace(/\s/g, '')}`} className="btn">{LINKS.phone}</a></Magnetic>
            </div>
          </Reveal>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1080px] flex-wrap justify-between gap-2 border-t border-line px-5 py-8 font-mono text-[13px] text-faint">
        <span>© {new Date().getFullYear()} Purv Patel</span>
        <span>Designed &amp; built from scratch · React · Framer Motion</span>
      </footer>
    </div>
  )
}

/* ---------- small local components ---------- */
function Section({ id, title, tag, children, bg }) {
  return (
    <section id={id} className={`relative py-16 ${bg ? 'overflow-hidden' : ''}`}>
      {bg && <DotGrid />}
      <div className="relative z-10">
        <Reveal className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row">
          <h2 className="font-display text-[clamp(38px,7vw,78px)] uppercase leading-[0.88]">
            <ScrambleText text={title} />
          </h2>
          <span className="whitespace-nowrap pt-2.5 font-mono text-[13px] text-faint">{tag}</span>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

function StatBlk({ value, suffix, label, border }) {
  return (
    <div className={`flex flex-1 flex-col justify-center p-7 ${border ? 'border-t border-line' : ''}`}>
      <b className="block font-display text-[clamp(30px,4vw,48px)] leading-none tracking-[-0.02em]">
        <CountUp value={value} suffix={suffix} />
      </b>
      <span className="mt-1 text-[13px] text-faint">{label}</span>
    </div>
  )
}

function Cross({ l, t }) {
  return (
    <span
      className="pointer-events-none absolute z-20 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 md:block"
      style={{ left: `${l}%`, top: `${t}%` }}
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line2" />
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-line2" />
    </span>
  )
}

function Tag({ children }) {
  return (
    <span className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-dim transition-colors hover:border-accent hover:text-accent">
      {children}
    </span>
  )
}

function Accordion({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="border-t border-line">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <Reveal key={it.n}>
            <div className="border-b border-line">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[auto_1fr_auto_auto] md:gap-5"
              >
                <span className="font-mono text-[13px] text-accent">{it.n}</span>
                <span className="font-display text-[clamp(20px,3.2vw,34px)] uppercase tracking-[-0.01em]">{it.title}</span>
                <span className="hidden font-mono text-[13px] text-faint md:block">{it.tag}</span>
                <span className={`text-2xl text-dim transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>+</span>
              </button>
              <div className={`acc-body ${isOpen ? 'open' : ''}`}>
                <div><p className="max-w-[640px] pb-6 text-[15px] text-dim">{it.body}</p></div>
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
