import { useEffect, useRef, useState } from 'react'
import {
  motion, useScroll, useTransform, useSpring, useInView, useMotionValueEvent,
} from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Check, Download, Github, Linkedin, Lock, Mail,
  Menu, X,
} from 'lucide-react'
import { profile } from '@/data/profile'
import { projects, type CaseStudy } from '@/data/projects'
import { withBase } from '@/lib/url'

const EASE = [0.16, 1, 0.3, 1] as const

const order = ['hineni', 'crm-hineni', 'jarvs-prospect', 'autopilot', 'devclub', 'drophouse', 'studio97', 'vivamart', 'jarvis-trader', 'medflow']
const ordered = [...projects].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))
const featured = ordered.slice(0, 4)
const rest = ordered.slice(4)

const models = [
  { name: 'Academia', en: 'Academia', img: 'projects/modelo-academia.png', href: 'https://previews.hineni.agency/academia', note: 'Matrículas, planos e grade de aulas' },
  { name: 'Lancheria', en: 'Lancheria', img: 'projects/modelo-lancheria.png', href: 'https://previews.hineni.agency/lancheria', note: 'Cardápio digital com carrinho e checkout' },
  { name: 'Veículos', en: 'Veículos', img: 'projects/modelo-veiculos.png', href: 'https://previews.hineni.agency/veiculos', note: 'Estoque com fichas técnicas' },
  { name: 'Salão', en: 'Salão', img: 'projects/modelo-salao.png', href: 'https://previews.hineni.agency/salao', note: 'Agendamento online e serviços' },
]
const modelNames = ['Salão', 'Veículos', 'Vidraçaria', 'Lancheria', 'Academia', 'Clínica', 'Pet', 'Moda', 'Móveis', 'Loja', 'Mecânica']

/* ---------- motion primitives ---------- */

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

function LineReveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.16em] -mb-[0.16em] pr-[0.06em] -mr-[0.06em] ${className ?? ''}`}>
      <motion.span
        className="block"
        initial={{ y: '112%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.05, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref}>{value}{suffix}</span>
}

function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items]
  return (
    <div className={`overflow-hidden border-y ${dark ? 'border-black/15 bg-[#D9A441] text-[#07101F]' : 'border-white/10 bg-white/[0.02] text-white/85'}`} aria-hidden>
      <div className="marquee-track flex w-max items-center gap-0 py-4">
        {[0, 1].map(half => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center whitespace-nowrap text-sm font-bold uppercase tracking-[0.22em]">
                <span className="px-6">{item}</span>
                <span className={dark ? 'text-[#07101F]/50' : 'text-[#D9A441]'}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function SectionHead({ index, label, title, sub }: { index: string; label: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="relative">
      <Reveal>
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#D9A441]">
          <span>({index})</span><span className="h-px w-14 bg-[#D9A441]/60" /><span>{label}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-6 max-w-4xl text-[40px] font-black leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-7xl">{title}</h2>
      </Reveal>
      {sub && <Reveal delay={0.16}><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">{sub}</p></Reveal>}
    </div>
  )
}

/* ---------- nav ---------- */

function Nav() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })
  const links = [['Trabalhos', '#projects'], ['Modelos', '#models'], ['Processo', '#process'], ['Por que eu', '#why-work-with-me'], ['Contato', '#contact']]
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/[0.07] bg-[#04070F]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 lg:px-12">
          <a href="#top" className="group flex items-center gap-3">
            <img src={withBase('branding/hineni-logo.jpg')} alt="" className="h-10 w-10 rounded-full object-cover ring-1 ring-[#D9A441]/60 transition duration-500 group-hover:rotate-[8deg]" />
            <span className="leading-none">
              <strong className="block whitespace-nowrap text-[15px] font-black tracking-[0.08em]">JONANN VICTOR</strong>
              <span className="mt-1 block whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.16em] text-[#D9A441] sm:text-[10px] sm:tracking-[0.24em]">Full-Stack Developer Jr</span>
            </span>
          </a>
          <nav className="hidden items-center gap-9 text-sm text-white/70 lg:flex">
            {links.map(([l, h], i) => (
              <a key={h} href={h} className="group relative py-2 transition hover:text-white">
                <span className="mr-1.5 font-mono text-[10px] text-[#D9A441]">0{i + 1}</span>{l}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#D9A441] transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            ))}
            <a href={withBase(profile.resumeUrl)} download className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-5 py-2.5 font-bold text-[#07101F] transition hover:-translate-y-0.5 hover:bg-[#EBC06A]">
              Currículo <Download className="h-4 w-4" />
            </a>
          </nav>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="rounded-full border border-white/15 p-2.5 lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-white/10 px-5 py-3 lg:hidden">
            {links.map(([l, h]) => <a key={h} onClick={() => setOpen(false)} href={h} className="block py-3 text-xl font-bold">{l}</a>)}
            <a href={withBase(profile.resumeUrl)} download onClick={() => setOpen(false)} className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-5 py-2.5 font-bold text-[#07101F]">Currículo <Download className="h-4 w-4" /></a>
          </nav>
        )}
      </div>
      <motion.div className="h-[2px] origin-left bg-gradient-to-r from-[#D9A441] via-[#EBC06A] to-[#8A5A12]" style={{ scaleX: progress }} />
    </header>
  )
}

/* ---------- hero: asymmetric split — text on dark left, portrait right ---------- */

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14])
  const titleX = useTransform(scrollYProgress, [0, 1], ['0%', '-4%'])
  const fadeOut = useTransform(scrollYProgress, [0, 0.75], [1, 0.25])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-[#04070F]">
      {/* dark background behind the text (left) */}
      <div className="absolute inset-0 -z-20 bg-[#04070F]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(720px_420px_at_18%_38%,rgba(217,164,65,0.16),transparent_65%)]" />
      {/* cut-out portrait (transparent PNG-style) on the right, over the dark background */}
      <div className="absolute inset-y-0 right-0 -z-10 w-[70%] bg-[radial-gradient(560px_560px_at_72%_42%,rgba(217,164,65,0.20),transparent_68%)] lg:w-[52%]" />
      <motion.div
        className="absolute bottom-0 right-[-14%] -z-10 h-[46%] w-[72%] opacity-90 sm:right-0 sm:h-[78%] sm:w-[58%] sm:opacity-100 lg:h-[94%] lg:w-[46%]"
        style={{ y: photoY, scale: photoScale }}
      >
        <img
          src={withBase('jonann-cutout.webp')}
          alt="Jonann Victor"
          className="h-full w-full object-contain object-bottom [mask-image:linear-gradient(to_top,transparent_0%,black_16%)] sm:object-center"
        />
      </motion.div>
      {/* legibility: solid dark behind the text on the left */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#04070F] via-[#04070F]/30 to-transparent lg:via-[#04070F]/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#04070F] via-transparent to-transparent sm:to-[#04070F]/35" />
      <div className="grain absolute inset-0 -z-10" />

      <motion.div style={{ opacity: fadeOut }} className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-center px-5 pb-8 pt-28 lg:px-12 lg:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
          className="mb-10 flex flex-wrap items-center gap-3 lg:mb-14"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/40 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.13em] text-white/90 backdrop-blur-md sm:text-[11px] sm:tracking-[0.2em]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Aberto a vagas júnior / estágio
          </span>
          <span className="hidden rounded-full border border-white/15 bg-black/30 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 backdrop-blur-md sm:inline-flex">
            Três Coroas · Brasil · Remoto
          </span>
        </motion.div>

        <motion.div style={{ x: titleX }}>
          <p className="mb-5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.22em] text-[#EBC06A] sm:text-xs sm:tracking-[0.34em]">
            <LineReveal delay={0.25}>Jonann Victor — Portfólio ©2026</LineReveal>
          </p>
          <h1 className="max-w-[14ch] text-[11.8vw] font-black uppercase leading-[0.94] tracking-[-0.035em] sm:text-[10.5vw] lg:text-[6.9rem] xl:text-[7.8rem]">
            <LineReveal delay={0.35}>Construindo</LineReveal>
            <LineReveal delay={0.47}>
              <span className="font-serif font-normal normal-case italic tracking-normal text-[#EBC06A]">software</span>
            </LineReveal>
            <LineReveal delay={0.59}>que funciona</LineReveal>
          </h1>
        </motion.div>

        <div className="mt-7 grid items-end gap-6 border-t border-white/15 pt-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.p
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.85, ease: EASE }}
            className="max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Sou <strong className="text-white">Full-Stack Developer Jr</strong> e fundador da Agência Hineni.
            Construo sites, produtos SaaS, APIs e automações que resolvem problemas reais de empresas —
            com React, Next.js, TypeScript, Node.js e SQL.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.98, ease: EASE }}
            className="flex flex-wrap gap-3 lg:justify-end"
          >
            <a href="#projects" className="group inline-flex items-center gap-2.5 rounded-full bg-[#D9A441] px-7 py-4 font-bold text-[#07101F] transition hover:-translate-y-0.5 hover:bg-[#EBC06A]">
              Veja meu trabalho <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" />
            </a>
            <a href="https://github.com/JonannVictor/hineni-modelos" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-black/30 px-7 py-4 font-bold backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#D9A441]/70 hover:text-[#EBC06A]">
              11 modelos ao vivo <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.15 }}
          className="mt-7 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 bg-black/30 backdrop-blur-md"
        >
          {[
            { value: <Counter to={11} />, label: 'Modelos de segmentos ao vivo' },
            { value: <Counter to={10} suffix="+" />, label: 'Produtos e estudos de caso' },
            { value: <Counter to={3} />, label: 'Sistemas SaaS em produção' },
          ].map(stat => (
            <div key={stat.label} className="px-4 py-4 sm:px-7">
              <div className="text-3xl font-black tracking-tight text-white sm:text-4xl">{stat.value}</div>
              <div className="mt-1.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-white/60 sm:text-[11px] sm:tracking-[0.18em]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ---------- models: sticky horizontal scroll gallery ---------- */

function Models() {
  const ref = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [shift, setShift] = useState(0)
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (track) setShift(Math.max(0, track.scrollWidth - window.innerWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    // browser translation rewrites text and widens the track: remeasure
    const ro = typeof ResizeObserver !== 'undefined' && trackRef.current ? new ResizeObserver(measure) : null
    if (ro && trackRef.current) ro.observe(trackRef.current)
    const mo = new MutationObserver(measure)
    mo.observe(document.body, { childList: true, subtree: true, characterData: true })
    return () => { window.removeEventListener('resize', measure); ro?.disconnect(); mo.disconnect() }
  }, [])
  const { scrollYProgress } = useScroll({ target: ref })
  const x = useTransform(scrollYProgress, [0, 1], [0, -shift])
  const barScale = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })

  return (
    <section id="models" className="relative">
      <div ref={ref} className="relative h-[280vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-6 pt-20 sm:pb-8 sm:pt-24">
          <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#D9A441]">
                  <span>(01)</span><span className="h-px w-14 bg-[#D9A441]/60" /><span className="leading-relaxed">Vitrine ao vivo — continue rolando</span>
                </div>
                <h2 className="mt-4 text-[38px] font-black leading-[1.02] tracking-[-0.03em] sm:mt-5 sm:text-6xl lg:text-7xl">
                  11 modelos,<br /><span className="font-serif font-normal italic text-[#EBC06A]">funcionando online.</span>
                </h2>
              </div>
              <a href="https://github.com/JonannVictor/hineni-modelos" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold transition hover:border-[#D9A441]/70 hover:text-[#EBC06A]">
                Repositório da vitrine <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <motion.div ref={trackRef} style={{ x }} className="mt-6 flex w-max gap-5 pl-5 pr-5 sm:mt-10 lg:mt-12 lg:pl-12 lg:pr-12">
            {models.map((m, i) => (
              <a
                key={m.name} href={m.href} target="_blank" rel="noreferrer"
                className="group relative block w-[78vw] shrink-0 overflow-hidden rounded-[26px] border border-white/10 bg-[#0A1120] sm:w-[54vw] lg:w-[38vw]"
              >
                <div className="overflow-hidden">
                  <img src={withBase(m.img)} alt={`${m.en} model`} className="aspect-[16/10] w-full object-cover object-top transition duration-[900ms] ease-out group-hover:scale-[1.06]" />
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#D9A441]">0{i + 1} — {m.en}</div>
                    <div className="mt-2 text-3xl font-black tracking-tight">{m.name}</div>
                    <p className="mt-1.5 text-sm text-white/60">{m.note}</p>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 transition duration-500 group-hover:rotate-45 group-hover:border-[#D9A441] group-hover:bg-[#D9A441] group-hover:text-[#07101F]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </a>
            ))}
            <a
              href="https://www.hineni.agency/exemplos" target="_blank" rel="noreferrer"
              className="group flex w-[70vw] shrink-0 flex-col justify-between rounded-[26px] border border-[#D9A441]/45 bg-gradient-to-br from-[#D9A441]/22 via-[#0A1120] to-[#0A1120] p-7 sm:w-[42vw] lg:w-[28vw]"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#EBC06A]">+7 outros segmentos</span>
              <span>
                <span className="block text-[32px] font-black leading-[1.02] tracking-tight sm:text-4xl">Veja todos<br />os 11 modelos</span>
                <span className="mt-4 inline-flex items-center gap-2 font-bold text-[#EBC06A]">hineni.agency/exemplos <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              </span>
            </a>
          </motion.div>

          <div className="mx-auto mt-10 w-full max-w-[1440px] px-5 lg:px-12">
            <div className="h-px w-full bg-white/10">
              <motion.div className="h-px origin-left bg-[#D9A441]" style={{ scaleX: barScale }} />
            </div>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-8 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
              <span className="shrink-0 text-[#D9A441]/80">Role →</span><span className="min-w-0">{modelNames.join(' · ')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- projects ---------- */

function ParallaxImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ''}`}>
      <motion.img src={src} alt={alt} style={{ y }} className="absolute inset-0 h-[116%] w-full object-cover object-top" />
    </div>
  )
}

function CaseDetails({ p }: { p: CaseStudy }) {
  return (
    <div className="space-y-5 text-[15px] leading-relaxed text-white/70">
      <p><strong className="text-white">Problema.</strong> {p.goal}</p>
      <p><strong className="text-white">Solução.</strong> {p.solution}</p>
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {p.keyFeatures.map(f => (
          <li key={f} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-[#D9A441]" />{f}</li>
        ))}
      </ul>
    </div>
  )
}

function FeaturedProject({ p, index }: { p: CaseStudy; index: number }) {
  const [open, setOpen] = useState(index === 0)
  const img = p.image ? withBase(p.image) : withBase('projects/confidential-hineni-preview.png')
  const flip = index % 2 === 1
  return (
    <article className="group relative border-t border-white/10 py-14 lg:py-20">
      <div className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14`}>
        <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[36px] bg-[#D9A441]/10 opacity-0 blur-2xl transition duration-700 group-hover:opacity-100" />
            <ParallaxImage src={img} alt={p.name} className="relative aspect-[16/10] rounded-[26px] border border-white/10" />
            <span className="absolute left-5 top-5 rounded-full bg-black/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/90 backdrop-blur">
              Case 0{index + 1} · {p.platform}
            </span>
            {p.confidential && (
              <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3.5 py-1.5 text-[11px] font-semibold text-white/90 backdrop-blur">
                <Lock className="h-3 w-3" /> Privado
              </span>
            )}
          </div>
        </Reveal>
        <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D9A441]">{p.role}</div>
            <h3 className="mt-4 text-5xl font-black tracking-[-0.03em] lg:text-6xl">{p.name}</h3>
            <p className="mt-4 text-lg leading-relaxed text-white/70">{p.tagline}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.techStack.slice(0, 6).map(t => (
                <span key={t} className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/70 transition hover:border-[#D9A441]/60 hover:text-[#EBC06A]">{t}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {p.links.demo && (
                <a href={p.links.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#07101F] transition hover:-translate-y-0.5 hover:bg-[#EBC06A]">
                  Projeto ao vivo <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {p.links.github && (
                <a href={p.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold transition hover:border-[#D9A441]/70 hover:text-[#EBC06A]">
                  Code <Github className="h-4 w-4" />
                </a>
              )}
              <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-[#EBC06A]">
                {open ? 'Ocultar case' : 'Ler o case'}
                <ArrowDown className={`h-4 w-4 transition duration-500 ${open ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {p.confidential && <p className="mt-3 text-sm text-white/50">{p.confidential}</p>}
          </Reveal>
        </div>
      </div>
      {open && (
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="mt-10 rounded-[26px] border border-white/10 bg-white/[0.028] p-7 lg:p-10">
          <CaseDetails p={p} />
        </motion.div>
      )}
    </article>
  )
}

function IndexProject({ p, index }: { p: CaseStudy; index: number }) {
  const [open, setOpen] = useState(false)
  const img = p.image ? withBase(p.image) : withBase('projects/confidential-hineni-preview.png')
  return (
    <div className="border-t border-white/10">
      <button onClick={() => setOpen(!open)} className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left sm:gap-8">
        <span className="font-mono text-sm text-[#D9A441]">{String(index).padStart(2, '0')}</span>
        <span className="min-w-0">
          <span className="block truncate text-2xl font-black tracking-tight transition duration-500 group-hover:translate-x-2 group-hover:text-[#EBC06A] sm:text-4xl">{p.name}</span>
          <span className="mt-1 block text-sm leading-snug text-white/60 sm:truncate">{p.tagline}</span>
        </span>
        <span className="flex items-center gap-4">
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 md:block">{p.techStack.slice(0, 3).join(' · ')}</span>
          <span className={`grid h-11 w-11 place-items-center rounded-full border border-white/15 transition duration-500 ${open ? 'rotate-180 border-[#D9A441] bg-[#D9A441] text-[#07101F]' : 'group-hover:border-[#D9A441]/70'}`}>
            <ArrowDown className="h-4 w-4" />
          </span>
        </span>
      </button>
      {open && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE }} className="grid gap-8 pb-10 lg:grid-cols-2">
          <ParallaxImage src={img} alt={p.name} className="aspect-[16/10] rounded-[22px] border border-white/10" />
          <div>
            <CaseDetails p={p} />
            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.demo && <a href={p.links.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#07101F] transition hover:bg-[#EBC06A]">Projeto ao vivo <ArrowUpRight className="h-4 w-4" /></a>}
              {p.links.github && <a href={p.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold transition hover:border-[#D9A441]/70 hover:text-[#EBC06A]">Code <Github className="h-4 w-4" /></a>}
              {p.confidential && <span className="self-center text-sm text-white/50">{p.confidential}</span>}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

/* ---------- stack / process / why ---------- */

function DriftRow({ children, range = 60 }: { children: React.ReactNode; range?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [range, -range])
  return <div ref={ref} className="overflow-hidden"><motion.div style={{ x }} className="w-max">{children}</motion.div></div>
}

function Stack() {
  const rows: [string, string[]][] = [
    ['Frontend', ['React', 'Next.js', 'TypeScript', 'Tailwind CSS']],
    ['Backend', ['Node.js', 'Express', 'REST APIs', 'SQL']],
    ['Dados & Cloud', ['PostgreSQL', 'Supabase', 'Vercel', 'Render']],
    ['Craft', ['Git', 'Framer Motion', 'UI Design', 'Automação']],
  ]
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#060B16] py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-12">
        <SectionHead index="03" label="Stack" title={<>Ferramentas que eu <span className="font-serif font-normal italic text-[#EBC06A]">domino.</span></>} />
      </div>
      <div className="mt-14 space-y-1">
        {rows.map(([label, items], i) => (
          <DriftRow key={label} range={i % 2 === 0 ? 36 : -36}>
            <div className="flex items-baseline gap-6 whitespace-nowrap px-14 py-2 lg:px-24">
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D9A441]">{label}</span>
              {items.map(item => (
                <span key={item} className="text-4xl font-black leading-[1.12] tracking-tight text-white/90 transition hover:text-[#EBC06A] sm:text-6xl">
                  {item}<span className="ml-6 text-[#D9A441]">·</span>
                </span>
              ))}
            </div>
          </DriftRow>
        ))}
      </div>
    </section>
  )
}

function Process() {
  const steps: [string, string][] = [
    ['Descoberta', 'Entender o problema real, os usuários e as restrições antes de escrever uma única linha de código.'],
    ['Arquitetura', 'Desenhar um sistema simples de entender hoje e fácil de evoluir amanhã.'],
    ['Desenvolvimento', 'Entregar código limpo, tipado e testado — iterando em incrementos pequenos e revisáveis.'],
    ['Deploy', 'Subir para produção com CI/CD, monitoramento e um caminho claro de rollback.'],
  ]
  const journey: [string, boolean][] = [
    ['Fundei a Hineni', false],
    ['Comecei a construir software para empresas', false],
    ['Análise e Desenvolvimento de Sistemas — cursando', true],
  ]
  return (
    <section id="process" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-12 lg:py-32">
      <SectionHead index="04" label="Como eu trabalho" title={<>Como eu construo <span className="font-serif font-normal italic text-[#EBC06A]">software.</span></>} />
      <div className="mt-14">
        {steps.map(([title, desc], i) => (
          <Reveal key={title} delay={i * 0.05}>
            <div className="group grid gap-3 border-t border-white/10 py-8 transition-colors hover:bg-white/[0.02] sm:grid-cols-[110px_1fr_1.2fr] sm:items-baseline sm:gap-8 sm:px-4">
              <span className="font-mono text-sm text-[#D9A441]">/0{i + 1}</span>
              <h3 className="text-3xl font-black tracking-tight transition duration-500 group-hover:translate-x-2 group-hover:text-[#EBC06A] sm:text-4xl">{title}</h3>
              <p className="max-w-xl leading-relaxed text-white/60">{desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal><h3 className="text-4xl font-black tracking-tight">A jornada<br />até aqui</h3></Reveal>
        <ul>
          {journey.map(([t, current], i) => (
            <Reveal key={t} delay={i * 0.07}>
              <li className="flex items-center gap-4 border-b border-white/10 py-6">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${current ? 'bg-[#D9A441] shadow-[0_0_18px_rgba(217,164,65,0.9)]' : 'bg-white/30'}`} />
                <span className="text-lg font-semibold sm:text-xl">{t}</span>
                {current && <span className="ml-auto rounded-full border border-[#D9A441]/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#EBC06A]">Atual</span>}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Why() {
  const reasons: [string, string][] = [
    ['Desenvolvimento ponta a ponta', 'Do schema do banco de dados à UI em produção — eu domino a stack inteira, não só um pedaço dela.'],
    ['Arquitetura escalável', 'Sistemas feitos para crescer de verdade, não só para a demo — fronteiras claras, contratos tipados e padrões sensatos.'],
    ['Soluções focadas no negócio', 'Cada decisão técnica é pesada pelo que realmente faz a empresa avançar.'],
    ['Comunicação clara', 'Atualizações diretas, prazos realistas, sem enrolação — você sempre sabe exatamente em que pé está o projeto.'],
  ]
  return (
    <section id="why-work-with-me" className="border-t border-white/10 bg-white/[0.018]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 lg:px-12 lg:py-32">
        <SectionHead index="05" label="O diferencial" title={<>Por que trabalhar <span className="font-serif font-normal italic text-[#EBC06A]">comigo.</span></>} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[26px] border border-white/10 bg-white/10 sm:grid-cols-2">
          {reasons.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 0.06} className="bg-[#070D19]">
              <div className="group h-full p-8 transition-colors duration-500 hover:bg-[#0B1424] lg:p-10">
                <div className="flex items-start justify-between">
                  <span className="text-6xl font-black tracking-tighter text-white/15 transition duration-500 group-hover:text-[#D9A441]/55">0{i + 1}</span>
                  <ArrowUpRight className="h-6 w-6 text-white/35 transition duration-500 group-hover:rotate-45 group-hover:text-[#EBC06A]" />
                </div>
                <h3 className="mt-10 text-2xl font-black tracking-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- footer ---------- */

function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], [70, 0])
  const year = new Date().getFullYear()
  return (
    <footer id="contact" ref={ref} className="relative overflow-hidden border-t border-white/10 bg-[#03060D]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#D9A441]/12 blur-[130px]" />
      <motion.div style={{ y }} className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-28 text-center lg:px-12">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D9A441]">(06) — Entre em contato</p>
          <h2 className="mx-auto mt-7 max-w-5xl text-[12.5vw] font-black uppercase leading-[0.96] tracking-[-0.03em] sm:text-8xl lg:text-[9rem]">
            Vamos construir<br />
            <span className="font-serif font-normal normal-case italic tracking-normal text-[#EBC06A]">algo</span> incrível
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/60">
            Tem um projeto em mente, uma vaga júnior ou só quer trocar uma ideia? Estou sempre aberto a uma boa conversa.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={profile.links.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-[#D9A441] px-8 py-4 font-bold text-[#07101F] transition hover:-translate-y-0.5 hover:bg-[#EBC06A]">
              Diga olá <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={withBase(profile.resumeUrl)} download className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-4 font-bold transition hover:-translate-y-0.5 hover:border-[#D9A441]/70 hover:text-[#EBC06A]">
              Baixar currículo <Download className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 flex justify-center gap-3">
            {([
              { Icon: Github, href: profile.links.github, label: 'GitHub' },
              { Icon: Linkedin, href: profile.links.linkedin, label: 'LinkedIn' },
              { Icon: Mail, href: `mailto:${profile.links.email}`, label: 'Email' },
            ]).map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition duration-500 hover:-translate-y-1 hover:border-[#D9A441]/70 hover:text-[#EBC06A]">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </Reveal>
        <div className="mt-24 flex flex-col justify-between gap-2 border-t border-white/10 pt-7 text-left font-mono text-xs text-white/40 sm:flex-row lg:pr-28">
          <p>© {year} {profile.name}. Todos os direitos reservados.</p>
          <p>Feito com React, TypeScript e Tailwind CSS.</p>
        </div>
      </motion.div>
    </footer>
  )
}

/* ---------- app ---------- */

export default function App() {
  const [scrolled, setScrolled] = useState(0)
  const { scrollYProgress } = useScroll()
  useMotionValueEvent(scrollYProgress, 'change', v => setScrolled(Math.round(v * 100)))

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#04070F] font-display text-white antialiased">
      <Nav />
      {/* side scroll meter */}
      <div className="pointer-events-none fixed bottom-6 right-6 z-40 hidden items-center gap-3 lg:flex" aria-hidden>
        <span className="font-mono text-[11px] tracking-[0.2em] text-white/60">{String(scrolled).padStart(3, '0')}%</span>
        <span className="relative h-16 w-px bg-white/15">
          <motion.span className="absolute left-0 top-0 w-px origin-top bg-[#D9A441]" style={{ height: '100%', scaleY: scrollYProgress }} />
        </span>
      </div>

      <main>
        <Hero />
        <Marquee dark items={['React', 'Next.js', 'TypeScript', 'Node.js', 'SQL', 'SaaS', 'APIs', 'Automação']} />
        <Models />

        <section id="projects" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-12 lg:py-32">
          <SectionHead
            index="02" label="Trabalhos selecionados"
            title={<>Produtos feitos para <span className="font-serif font-normal italic text-[#EBC06A]">operações reais.</span></>}
            sub="Primeiro os sistemas da própria Hineni: site da agência e modelos, CRM, geração de leads e operação de conteúdo com IA. Código privado continua privado; o trabalho e as decisões estão documentados."
          />
          <div className="mt-8">
            {featured.map((p, i) => <FeaturedProject key={p.slug} p={p} index={i} />)}
          </div>
          <Reveal className="mb-2 mt-20">
            <h3 className="flex items-baseline gap-4 text-4xl font-black tracking-tight">
              Mais projetos <span className="font-mono text-sm font-normal text-[#D9A441]">({rest.length})</span>
            </h3>
          </Reveal>
          <div className="border-b border-white/10">
            {rest.map((p, i) => <IndexProject key={p.slug} p={p} index={i + 5} />)}
          </div>
        </section>

        <Stack />
        <Process />
        <Why />
        <Marquee items={['Aberto a trabalho', 'Júnior / Estágio', 'Remoto', 'React', 'Next.js', 'TypeScript']} />
      </main>
      <Footer />
    </div>
  )
}
