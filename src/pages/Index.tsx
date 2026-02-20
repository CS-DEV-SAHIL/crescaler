import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Star, ChevronRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import heroBg from '@/assets/hero-bg.jpg';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';


// ── Client logos (text-based) ──────────────────────────────
const clients = [
  'Vercel', 'Notion', 'Linear', 'Figma', 'Stripe', 'Loom',
  'Vercel', 'Notion', 'Linear', 'Figma', 'Stripe', 'Loom',
];

// ── Portfolio items ────────────────────────────────────────
const portfolio = [
  {
    id: 1,
    title: 'Helio — Brand Identity',
    category: 'Design',
    year: '2024',
    color: 'hsl(68 100% 50%)',
    textColor: 'hsl(0 0% 5.5%)',
    description: 'Complete visual identity system for a next-gen fintech startup.',
  },
  {
    id: 2,
    title: 'Orbit — Growth Campaign',
    category: 'Marketing',
    year: '2024',
    color: 'hsl(0 0% 5.5%)',
    textColor: 'hsl(0 0% 100%)',
    description: 'Multi-channel strategy that drove 340% organic growth in 90 days.',
  },
  {
    id: 3,
    title: 'Lumis — AI Platform',
    category: 'AI Automation',
    year: '2024',
    color: 'hsl(0 0% 96.5%)',
    textColor: 'hsl(0 0% 5.5%)',
    description: 'End-to-end automation suite reducing ops overhead by 70%.',
  },
];

// ── Services ───────────────────────────────────────────────
const services = [
  {
    icon: '✦',
    title: 'Design',
    href: '/services/designing',
    desc: 'Brand identity, UI/UX systems, and visual language that commands attention and builds trust.',
    tags: ['Brand Identity', 'UI/UX', 'Motion'],
  },
  {
    icon: '◈',
    title: 'Marketing',
    href: '/services/marketing',
    desc: 'Performance-driven campaigns that capture demand, convert audiences, and scale revenue.',
    tags: ['Growth', 'Content', 'Paid Media'],
  },
  {
    icon: '◉',
    title: 'AI Automation',
    href: '/services/ai-automation',
    desc: 'Intelligent workflows and automation systems that reduce friction and multiply output.',
    tags: ['Workflows', 'LLMs', 'Integration'],
  },
];

// ── Testimonials ───────────────────────────────────────────
const testimonials = [
  {
    quote: "Axiom completely redefined how we present to the world. The work is simply extraordinary.",
    name: 'Sarah Chen',
    role: 'CEO',
    company: 'Helio',
  },
  {
    quote: "The AI automation suite they built us saves 40 hours a week. ROI in the first month.",
    name: 'Marcus Rivera',
    role: 'COO',
    company: 'Orbit',
  },
  {
    quote: "Their design sensibility is unmatched. Every pixel has a reason. Truly elite work.",
    name: 'Priya Nair',
    role: 'Head of Brand',
    company: 'Lumis',
  },
];

// ── CursorGlow ─────────────────────────────────────────────
const CursorGlow = () => {
  const [pos, setPos] = useState({ x: -999, y: -999 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      className="cursor-glow"
      style={{ left: pos.x, top: pos.y }}
    />
  );
};

// ══════════════════════════════════════════════════════════════
const Index = () => {
  useReveal();

  return (
    <>
      <Navbar />
      <div className="relative overflow-x-hidden">
        <CursorGlow />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt=""
            className="w-full h-full object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <span className="tag-pill">Premium Digital Agency</span>
            <span className="text-xs text-muted-foreground font-medium">Est. 2019</span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.05] max-w-4xl mb-8 animate-fade-up"
            style={{ animationDelay: '0.2s', letterSpacing: '-0.025em' }}
          >
            We craft digital{' '}
            <span className="relative inline-block">
              experiences
              <span
                className="absolute bottom-1 left-0 w-full h-2 rounded-full opacity-40"
                style={{ background: 'hsl(68 100% 50%)' }}
              />
            </span>
            {' '}that matter.
          </h1>

          {/* Sub */}
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-12 animate-fade-up"
            style={{ animationDelay: '0.3s' }}
          >
            Axiom is a premium digital studio specializing in design, marketing, and AI automation for ambitious brands.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <Link to="/contact" className="btn-accent">
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/work" className="btn-outline">
              View Work <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap gap-10 mt-20 animate-fade-up"
            style={{ animationDelay: '0.55s' }}
          >
            {[
              { num: '120+', label: 'Projects Delivered' },
              { num: '98%', label: 'Client Satisfaction' },
              { num: '5yr', label: 'Industry Experience' },
              { num: '3×', label: 'Avg. Revenue Growth' },
            ].map((s) => (
              <div key={s.num}>
                <p className="text-3xl font-bold tracking-tight text-foreground">{s.num}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENTS MARQUEE ───────────────────────────────── */}
      <section className="py-14 border-y border-border overflow-hidden bg-secondary/50">
        <p className="section-label justify-center mb-8 reveal">Trusted by</p>
        <div className="relative flex overflow-x-hidden">
          <div className="animate-marquee flex gap-16 items-center whitespace-nowrap">
            {clients.map((c, i) => (
              <span
                key={i}
                className="text-xl font-bold tracking-tight text-muted-foreground/60 hover:text-foreground transition-colors duration-300 cursor-default select-none"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO PREVIEW ─────────────────────────────── */}
      <section className="py-28 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="section-label mb-4 reveal">Selected Work</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight reveal reveal-delay-1">
              Results that<br />speak for themselves.
            </h2>
          </div>
          <Link to="/work" className="btn-outline shrink-0 reveal">
            View All Work <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolio.map((p, i) => (
            <Link
              key={p.id}
              to="/work"
              className={`reveal reveal-delay-${i + 1} group portfolio-card hover-lift min-h-[420px] flex flex-col justify-end p-8`}
              style={{ background: p.color }}
            >
              {/* Category tag */}
              <div className="absolute top-6 left-6">
                <span
                  className="text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full"
                  style={{
                    background: p.textColor === 'hsl(0 0% 5.5%)' ? 'hsl(0 0% 5.5% / 0.08)' : 'hsl(0 0% 100% / 0.12)',
                    color: p.textColor,
                  }}
                >
                  {p.category}
                </span>
              </div>

              {/* Number */}
              <div
                className="absolute top-6 right-6 text-xs font-semibold tabular-nums"
                style={{ color: p.textColor, opacity: 0.4 }}
              >
                0{p.id} / {p.year}
              </div>

              {/* Content */}
              <div>
                <h3
                  className="text-2xl font-bold tracking-tight mb-2"
                  style={{ color: p.textColor }}
                >
                  {p.title}
                </h3>
                <p
                  className="text-sm leading-relaxed opacity-70"
                  style={{ color: p.textColor }}
                >
                  {p.description}
                </p>
                <div
                  className="mt-5 flex items-center gap-1.5 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: p.textColor }}
                >
                  View Project <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────── */}
      <section className="py-28 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label justify-center mb-4 reveal">What We Do</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight reveal reveal-delay-1">
              Services built for impact.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Link
                key={s.title}
                to={s.href}
                className={`reveal reveal-delay-${i + 1} group bg-background rounded-2xl p-8 hover-lift border border-border flex flex-col`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-6 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: 'hsl(68 100% 50%)' }}
                >
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
                <div className="flex flex-wrap gap-2 mt-6 mb-6">
                  {s.tags.map((t) => (
                    <span key={t} className="tag-pill">{t}</span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground group-hover:gap-3 transition-all duration-200">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────── */}
      <section className="py-28 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="section-label mb-4 reveal">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight reveal reveal-delay-1">
              What our clients say.
            </h2>
          </div>
          <div className="flex items-center gap-1.5 reveal">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-primary text-primary" />
            ))}
            <span className="text-sm text-muted-foreground ml-2">5.0 Average</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} bg-secondary rounded-2xl p-8 flex flex-col gap-6`}
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-base text-foreground leading-relaxed flex-1">
                "{t.quote}"
              </p>
              <div>
                <p className="font-semibold text-sm text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t.role} · {t.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────── */}
      <section className="py-28 max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className="rounded-3xl px-10 py-20 text-center relative overflow-hidden reveal"
          style={{ background: 'hsl(0 0% 5.5%)' }}
        >
          {/* Accent glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ background: 'hsl(68 100% 50%)' }}
          />
          <p className="section-label justify-center text-white/40 mb-6 reveal">Let's Begin</p>
          <h2
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight reveal reveal-delay-1"
            style={{ letterSpacing: '-0.025em' }}
          >
            Ready to transform<br />your brand?
          </h2>
          <p className="text-white/55 max-w-lg mx-auto mb-10 leading-relaxed reveal reveal-delay-2">
            From strategy to launch, we handle every detail. Let's create something that sets you apart permanently.
          </p>
          <Link to="/contact" className="btn-accent inline-flex reveal reveal-delay-3">
            Start a Project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      </div>
      <Footer />
    </>
  );
};

export default Index;

