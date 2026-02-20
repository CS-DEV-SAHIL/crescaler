import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface ServicePageProps {
  service: {
    label: string;
    title: string;
    intro: string;
    steps: { step: string; title: string; desc: string }[];
    benefits: string[];
    caseStudy: { client: string; result: string; desc: string };
  };
}

export const ServicePage = ({ service }: ServicePageProps) => {
  useReveal();

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-28">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-28">
          <p className="section-label mb-6 reveal">{service.label}</p>
          <h1
            className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-8 reveal reveal-delay-1"
            style={{ letterSpacing: '-0.025em' }}
          >
            {service.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed reveal reveal-delay-2">
            {service.intro}
          </p>
        </section>

        {/* Process Steps */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-28">
          <p className="section-label mb-10 reveal">Our Process</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.steps.map((s, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} p-8 rounded-2xl border border-border bg-background hover-lift`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold mb-5"
                  style={{ background: 'hsl(68 100% 50%)' }}
                >
                  {s.step}
                </div>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Case Study */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-28">
          <div
            className="rounded-3xl p-12 md:p-16 reveal"
            style={{ background: 'hsl(0 0% 5.5%)' }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
              <div>
                <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
                  Case Study — {service.caseStudy.client}
                </p>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                  {service.caseStudy.result}
                </h3>
                <p className="text-white/55 max-w-lg leading-relaxed">
                  {service.caseStudy.desc}
                </p>
              </div>
              <div
                className="shrink-0 text-6xl font-black tracking-tighter"
                style={{ color: 'hsl(68 100% 50%)' }}
              >
                ✦
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-28">
          <p className="section-label mb-10 reveal">Benefits</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.benefits.map((b, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${(i % 4) + 1} flex items-start gap-4 p-6 rounded-2xl bg-secondary`}
              >
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" style={{ color: 'hsl(68 100% 50%)' }} />
                <p className="text-sm font-medium leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
              Ready to get started?
            </h2>
            <p className="text-muted-foreground mb-10 max-w-md mx-auto">
              Let's scope your project and build a plan that delivers.
            </p>
            <Link to="/contact" className="btn-accent inline-flex">
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

// ── Three service pages ─────────────────────────────────────

export const ServiceDesigning = () => (
  <ServicePage service={{
    label: 'Services / Design',
    title: 'Design that defines brands.',
    intro: 'We craft visual identities, design systems, and digital products that capture attention and build lasting trust. Every pixel serves a purpose.',
    steps: [
      { step: '01', title: 'Research & Discovery', desc: 'Deep dive into your market, competitors, and user needs to uncover strategic opportunities.' },
      { step: '02', title: 'Brand Strategy', desc: 'Define your positioning, voice, and visual language before a single design is created.' },
      { step: '03', title: 'Concepting', desc: 'Explore multiple creative directions with mood boards, sketches, and initial concepts.' },
      { step: '04', title: 'Design Execution', desc: 'Refine selected concepts into polished, production-ready design assets.' },
      { step: '05', title: 'System & Handoff', desc: 'Build a comprehensive design system and deliver all files in the formats you need.' },
      { step: '06', title: 'Iteration & Support', desc: 'Post-launch refinement to ensure the design performs in the real world.' },
    ],
    benefits: [
      'Consistent brand identity across all touchpoints',
      'Design systems that scale with your team',
      'Increased conversion through intentional UX',
      'Reduced development time with clear specifications',
      'Higher perceived value and premium brand positioning',
      'Proprietary visual language competitors cannot copy',
    ],
    caseStudy: {
      client: 'Helio',
      result: '3× brand recall increase post-rebrand.',
      desc: 'Helio needed a brand that matched their product ambitions. We delivered a complete identity system — from logo to design system — that repositioned them as a premium fintech leader.',
    },
  }} />
);

export const ServiceMarketing = () => (
  <ServicePage service={{
    label: 'Services / Marketing',
    title: 'Marketing that moves numbers.',
    intro: 'Performance-first marketing strategies that capture demand, grow audiences, and convert traffic into sustained revenue. No vanity metrics.',
    steps: [
      { step: '01', title: 'Audit & Research', desc: 'Analyse your current performance, competitors, and untapped growth opportunities.' },
      { step: '02', title: 'Strategy Planning', desc: 'Build a channel-specific roadmap aligned to your revenue and growth targets.' },
      { step: '03', title: 'Content & Creative', desc: 'Produce high-converting content, copy, and creatives for every channel.' },
      { step: '04', title: 'Campaign Launch', desc: 'Execute across paid, organic, and owned channels with precision targeting.' },
      { step: '05', title: 'Optimise & Scale', desc: 'Continuous A/B testing and budget reallocation to compound returns.' },
      { step: '06', title: 'Reporting & Insights', desc: 'Clear, honest reporting with actionable recommendations each cycle.' },
    ],
    benefits: [
      'Measurable ROI from every campaign dollar',
      'Sustainable organic growth that compounds over time',
      'Reduced customer acquisition cost',
      'Brand authority that commands premium pricing',
      'Full-funnel attribution and clear performance data',
      'Content that continues working long after publication',
    ],
    caseStudy: {
      client: 'Orbit',
      result: '340% organic growth in 90 days.',
      desc: 'Orbit had the product but no audience. Our content strategy and SEO sprint took them from 800 to 32,000 monthly visitors in a single quarter, compounding ever since.',
    },
  }} />
);

export const ServiceAIAutomation = () => (
  <ServicePage service={{
    label: 'Services / AI Automation',
    title: 'Automation that multiplies output.',
    intro: 'Custom AI systems, intelligent workflows, and integration pipelines that remove friction, reduce costs, and unlock new capabilities for your team.',
    steps: [
      { step: '01', title: 'Process Audit', desc: 'Map your current workflows to identify high-value automation opportunities.' },
      { step: '02', title: 'Solution Design', desc: 'Architect the ideal automation stack using best-in-class AI tools and models.' },
      { step: '03', title: 'Build & Integrate', desc: 'Develop custom agents, pipelines, and integrations tailored to your stack.' },
      { step: '04', title: 'Test & Validate', desc: 'Rigorous testing to ensure accuracy, reliability, and security before launch.' },
      { step: '05', title: 'Deploy & Train', desc: 'Smooth deployment with team training so adoption is seamless from day one.' },
      { step: '06', title: 'Monitor & Improve', desc: 'Ongoing monitoring with continuous improvements as models and needs evolve.' },
    ],
    benefits: [
      'Eliminate repetitive manual tasks permanently',
      'Scale operations without proportional headcount growth',
      'Faster decision-making with AI-assisted data processing',
      'Consistent, error-free execution across workflows',
      'Competitive advantage through proprietary AI capabilities',
      'Significant reduction in operational costs',
    ],
    caseStudy: {
      client: 'Lumis',
      result: '70% reduction in operational overhead.',
      desc: 'Lumis was spending 60% of engineering time on manual data wrangling. Our custom AI pipeline automated their entire ingestion, classification, and reporting stack.',
    },
  }} />
);
