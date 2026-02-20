import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { ArrowUpRight, Clock } from 'lucide-react';

const posts = [
  {
    category: 'Design',
    title: 'Why White Space Is the Most Powerful Tool in UI Design',
    excerpt: 'The paradox of negative space: how doing less creates more impact, more trust, and better conversion rates.',
    readTime: '6 min read',
    date: 'Dec 10, 2024',
    accent: 'hsl(68 100% 50%)',
  },
  {
    category: 'Marketing',
    title: 'The Zero-Click Future: Winning SEO in an AI-First World',
    excerpt: "Search is changing faster than ever. Here's how ambitious brands can stay ahead of the algorithm shift.",
    readTime: '8 min read',
    date: 'Nov 28, 2024',
    accent: 'hsl(0 0% 5.5%)',
  },
  {
    category: 'AI Automation',
    title: 'Building an AI Agent That Actually Works in Production',
    excerpt: "Most AI demos fail in the real world. This is what we've learned shipping automation for enterprise clients.",
    readTime: '10 min read',
    date: 'Nov 15, 2024',
    accent: 'hsl(68 80% 40%)',
  },
  {
    category: 'Design',
    title: 'Design Systems at Scale: Lessons from 40+ Projects',
    excerpt: 'What works, what breaks, and the patterns we\'ve standardized after building design systems for dozens of teams.',
    readTime: '7 min read',
    date: 'Oct 30, 2024',
    accent: 'hsl(68 100% 50%)',
  },
  {
    category: 'Marketing',
    title: 'How We Generated $2.4M Pre-Launch for a B2B SaaS',
    excerpt: 'A step-by-step breakdown of the waitlist campaign strategy that changed everything for Vanta.',
    readTime: '9 min read',
    date: 'Oct 14, 2024',
    accent: 'hsl(0 0% 5.5%)',
  },
  {
    category: 'AI Automation',
    title: 'The Prompt Engineering Playbook We Use with Every Client',
    excerpt: 'Structured prompting isn\'t just for chatbots. Here are the frameworks we use in production AI systems.',
    readTime: '5 min read',
    date: 'Sep 29, 2024',
    accent: 'hsl(68 80% 40%)',
  },
];

const Blog = () => {
  useReveal();

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-28">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
          <p className="section-label mb-6 reveal">Insights</p>
          <h1
            className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-8 reveal reveal-delay-1"
            style={{ letterSpacing: '-0.025em' }}
          >
            Thinking out loud<br />about what works.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed reveal reveal-delay-2">
            Practical insights from our team on design, marketing, and AI — written for people who build things.
          </p>
        </section>

        {/* Featured post */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
          <div
            className="reveal group rounded-3xl overflow-hidden p-12 md:p-16 cursor-pointer hover-lift"
            style={{ background: 'hsl(0 0% 5.5%)' }}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="flex-1">
                <span className="tag-pill" style={{ background: 'hsl(68 100% 50% / 0.15)', color: 'hsl(68 100% 50%)', borderColor: 'hsl(68 100% 50% / 0.3)' }}>
                  Featured — {posts[0].category}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mt-6 mb-4 leading-tight">
                  {posts[0].title}
                </h2>
                <p className="text-white/50 leading-relaxed max-w-2xl">{posts[0].excerpt}</p>
                <div className="flex items-center gap-4 mt-6 text-white/35 text-sm">
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {posts[0].readTime}</span>
                  <span>{posts[0].date}</span>
                </div>
              </div>
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-white/20 group-hover:border-primary group-hover:bg-primary shrink-0 transition-all duration-300"
              >
                <ArrowUpRight className="w-5 h-5 text-white group-hover:text-foreground transition-colors" />
              </div>
            </div>
          </div>
        </section>

        {/* Posts grid */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((p, i) => (
              <div
                key={p.title}
                className={`reveal reveal-delay-${(i % 3) + 1} group bg-secondary rounded-2xl p-8 cursor-pointer hover-lift flex flex-col`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="tag-pill">{p.category}</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                <h3 className="text-lg font-bold tracking-tight leading-snug mb-3 flex-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{p.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {p.readTime}</span>
                  <span>{p.date}</span>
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

export default Blog;
