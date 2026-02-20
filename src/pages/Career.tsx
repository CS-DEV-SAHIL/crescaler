import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, DollarSign } from 'lucide-react';

const openRoles = [
  {
    title: 'Senior UI/UX Designer',
    dept: 'Design',
    type: 'Full-time',
    location: 'Remote',
    salary: '$90k–$130k',
  },
  {
    title: 'Growth Marketing Manager',
    dept: 'Marketing',
    type: 'Full-time',
    location: 'Hybrid — SF',
    salary: '$85k–$120k',
  },
  {
    title: 'AI/ML Engineer',
    dept: 'Engineering',
    type: 'Full-time',
    location: 'Remote',
    salary: '$130k–$180k',
  },
  {
    title: 'Brand Strategist',
    dept: 'Design',
    type: 'Contract',
    location: 'Remote',
    salary: '$80–$120/hr',
  },
];

const values = [
  { icon: '◈', title: 'Craft First', desc: 'We take immense pride in every detail. Mediocre work is never acceptable here.' },
  { icon: '◉', title: 'Radical Transparency', desc: 'Honest communication, clear expectations, no politics.' },
  { icon: '✦', title: 'Always Learning', desc: 'The industry moves fast. We invest heavily in our team\'s growth.' },
  { icon: '⬡', title: 'Deep Focus', desc: 'We protect maker time. Deep work drives our best output.' },
];

const Career = () => {
  useReveal();

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-28">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-28">
          <p className="section-label mb-6 reveal">Careers</p>
          <h1
            className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-8 reveal reveal-delay-1"
            style={{ letterSpacing: '-0.025em' }}
          >
            Build with the<br />
            <span style={{ color: 'hsl(68 100% 50%)' }}>best.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed reveal reveal-delay-2">
            We're a small, highly talented team creating exceptional work for ambitious clients. If you obsess over quality, you'll feel at home.
          </p>
        </section>

        {/* Values */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-28">
          <p className="section-label mb-10 reveal">Our Culture</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`reveal reveal-delay-${i + 1} p-7 rounded-2xl bg-secondary`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-5"
                  style={{ background: 'hsl(68 100% 50%)' }}
                >
                  {v.icon}
                </div>
                <h3 className="font-bold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Open Roles */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-28">
          <div className="flex items-end justify-between mb-10">
            <p className="section-label reveal">Open Positions</p>
            <span className="text-sm text-muted-foreground reveal">{openRoles.length} roles</span>
          </div>
          <div className="flex flex-col gap-4">
            {openRoles.map((r, i) => (
              <div
                key={r.title}
                className={`reveal reveal-delay-${(i % 4) + 1} group flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-2xl border border-border bg-background hover:border-primary/40 hover-lift transition-all duration-300 cursor-pointer`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="tag-pill">{r.dept}</span>
                    <span className="tag-pill">{r.type}</span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">{r.title}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {r.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5" /> {r.salary}
                  </span>
                  <button className="btn-accent py-2 px-5 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Apply <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8">
          <div
            className="rounded-3xl p-12 text-center reveal"
            style={{ background: 'hsl(68 100% 50%)' }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 text-foreground">
              Don't see your role?
            </h2>
            <p className="text-foreground/60 mb-8 max-w-md mx-auto">
              We're always interested in exceptional people. Send us your portfolio and a note about what you'd bring.
            </p>
            <Link to="/contact" className="btn-outline inline-flex">
              Say Hello <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Career;
