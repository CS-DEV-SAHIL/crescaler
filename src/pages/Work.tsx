import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'Helio — Brand Identity & Design System',
    category: 'Design',
    year: '2024',
    result: '3× brand recall increase',
    bg: 'hsl(68 100% 50%)',
    fg: 'hsl(0 0% 5.5%)',
  },
  {
    id: '02',
    title: 'Orbit — Performance Marketing',
    category: 'Marketing',
    year: '2024',
    result: '340% organic growth in 90 days',
    bg: 'hsl(0 0% 5.5%)',
    fg: 'hsl(0 0% 100%)',
  },
  {
    id: '03',
    title: 'Lumis — AI Automation Platform',
    category: 'AI Automation',
    year: '2024',
    result: '70% reduction in operational overhead',
    bg: 'hsl(0 0% 96.5%)',
    fg: 'hsl(0 0% 5.5%)',
  },
  {
    id: '04',
    title: 'Vanta — Product Launch Campaign',
    category: 'Marketing',
    year: '2023',
    result: '$2.4M in pre-launch revenue',
    bg: 'hsl(220 14% 10%)',
    fg: 'hsl(0 0% 100%)',
  },
  {
    id: '05',
    title: 'Forma — UI/UX Design',
    category: 'Design',
    year: '2023',
    result: 'NPS score improved from 32 to 71',
    bg: 'hsl(68 60% 90%)',
    fg: 'hsl(0 0% 5.5%)',
  },
  {
    id: '06',
    title: 'Nexus — Workflow Intelligence',
    category: 'AI Automation',
    year: '2023',
    result: '14hr/week saved per employee',
    bg: 'hsl(0 0% 8%)',
    fg: 'hsl(68 100% 50%)',
  },
];

const Work = () => {
  useReveal();

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-0">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
          <p className="section-label mb-6 reveal">Our Work</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight reveal reveal-delay-1" style={{ letterSpacing: '-0.025em' }}>
              120+ projects.<br />
              <span style={{ color: 'hsl(68 100% 50%)' }}>Real results.</span>
            </h1>
            <p className="text-muted-foreground max-w-sm leading-relaxed reveal reveal-delay-2">
              Every project is built with intention. We partner closely with our clients to deliver measurable, lasting impact.
            </p>
          </div>
        </section>

        {/* Filter tabs */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <div className="flex gap-2 flex-wrap reveal">
            {['All', 'Design', 'Marketing', 'AI Automation'].map((f) => (
              <button
                key={f}
                className="px-5 py-2 rounded-full text-sm font-medium border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200"
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        {/* Projects Grid */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <div
                key={p.id}
                className={`reveal reveal-delay-${(i % 4) + 1} group relative rounded-3xl overflow-hidden min-h-[360px] flex flex-col justify-between p-10 cursor-pointer hover-lift`}
                style={{ background: p.bg }}
              >
                {/* Top row */}
                <div className="flex justify-between items-start">
                  <span
                    className="text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full"
                    style={{
                      background: `${p.fg}18`,
                      color: p.fg,
                    }}
                  >
                    {p.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold opacity-40" style={{ color: p.fg }}>
                      {p.id} — {p.year}
                    </span>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0"
                      style={{ background: p.fg, color: p.bg }}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Bottom row */}
                <div>
                  <h3
                    className="text-2xl md:text-3xl font-bold tracking-tight mb-3 leading-tight"
                    style={{ color: p.fg, letterSpacing: '-0.02em' }}
                  >
                    {p.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: 'hsl(68 100% 50%)' }} />
                    <p className="text-sm font-medium opacity-70" style={{ color: p.fg }}>
                      {p.result}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Work;
