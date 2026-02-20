import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    number: '01',
    title: 'Design',
    href: '/services/designing',
    desc: 'We create brand identities, design systems, and digital experiences that elevate your presence and drive lasting recognition.',
    tags: ['Brand Identity', 'UI/UX Design', 'Motion & Animation', 'Design Systems'],
    accent: 'hsl(68 100% 50%)',
  },
  {
    number: '02',
    title: 'Marketing',
    href: '/services/marketing',
    desc: 'Data-driven marketing strategies that capture demand, build audiences, and convert visitors into loyal customers.',
    tags: ['Growth Strategy', 'Content Marketing', 'Paid Media', 'SEO & Analytics'],
    accent: 'hsl(0 0% 5.5%)',
  },
  {
    number: '03',
    title: 'AI Automation',
    href: '/services/ai-automation',
    desc: 'Custom AI workflows, integrations, and automation systems that free your team to focus on what truly matters.',
    tags: ['Workflow Automation', 'LLM Integration', 'Data Pipelines', 'Custom AI Agents'],
    accent: 'hsl(68 80% 42%)',
  },
];

const Services = () => {
  useReveal();

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-28">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
          <p className="section-label mb-6 reveal">Services</p>
          <h1
            className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-8 reveal reveal-delay-1"
            style={{ letterSpacing: '-0.025em' }}
          >
            Everything your<br />brand needs to win.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed reveal reveal-delay-2">
            Three core disciplines. One unified approach. We bring design, marketing, and AI together to build brands that outperform.
          </p>
        </section>

        {/* Services list */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col gap-4">
            {services.map((s, i) => (
              <Link
                key={s.title}
                to={s.href}
                className={`reveal reveal-delay-${i + 1} group flex flex-col md:flex-row md:items-center gap-8 p-10 rounded-3xl border border-border hover:border-primary/30 bg-background hover-lift transition-all duration-300`}
              >
                {/* Number */}
                <span
                  className="text-6xl font-black tracking-tighter shrink-0 w-20"
                  style={{ color: s.accent, opacity: 0.18 }}
                >
                  {s.number}
                </span>

                {/* Content */}
                <div className="flex-1">
                  <h2 className="text-3xl font-bold tracking-tight mb-3">{s.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-5 max-w-lg">{s.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="tag-pill">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-border group-hover:border-primary group-hover:bg-primary transition-all duration-300 shrink-0"
                >
                  <ArrowRight className="w-5 h-5 group-hover:text-foreground transition-colors duration-300" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Services;
