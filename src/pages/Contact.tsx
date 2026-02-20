import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { ArrowRight, Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  useReveal();
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-28">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
          <p className="section-label mb-6 reveal">Contact</p>
          <h1
            className="text-5xl md:text-7xl font-bold tracking-tight leading-tight reveal reveal-delay-1"
            style={{ letterSpacing: '-0.025em' }}
          >
            Let's build something<br />
            <span style={{ color: 'hsl(68 100% 50%)' }}>extraordinary.</span>
          </h1>
        </section>

        {/* Main grid */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left — info */}
            <div className="reveal">
              <p className="text-muted-foreground leading-relaxed mb-12 text-lg">
                Every great project starts with a conversation. Tell us about your goals, and we'll put together a tailored proposal within 48 hours.
              </p>

              <div className="flex flex-col gap-6 mb-12">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@axiom.studio' },
                  { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000' },
                  { icon: MapPin, label: 'Office', value: '123 Design Avenue, San Francisco, CA' },
                ].map((c) => (
                  <div key={c.label} className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: 'hsl(68 100% 50%)' }}
                    >
                      <c.icon className="w-4 h-4 text-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest mb-0.5">{c.label}</p>
                      <p className="font-medium text-foreground">{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl p-8 bg-secondary">
                <p className="font-semibold mb-2">Typical response time</p>
                <p className="text-muted-foreground text-sm">
                  We reply to all project inquiries within <strong>24 hours</strong>, and have proposals ready within <strong>48 hours</strong>.
                </p>
                <div className="mt-6 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-sm text-muted-foreground">Currently accepting new projects</p>
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="reveal reveal-delay-2">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[480px] text-center gap-6 rounded-3xl bg-secondary p-12">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                    style={{ background: 'hsl(68 100% 50%)' }}
                  >
                    ✦
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">Message sent!</h3>
                  <p className="text-muted-foreground max-w-xs">
                    Thank you for reaching out. We'll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Johnson"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 text-sm"
                      />
                    </div>
                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 text-sm"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Company
                    </label>
                    <input
                      type="text"
                      placeholder="Your Company"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 text-sm"
                    />
                  </div>

                  {/* Service */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Service Interest
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 text-sm text-foreground"
                    >
                      <option value="">Select a service…</option>
                      <option value="design">Design</option>
                      <option value="marketing">Marketing</option>
                      <option value="ai-automation">AI Automation</option>
                      <option value="full-service">Full-Service Partnership</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us about your project, goals, and timeline…"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 text-sm resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-accent justify-center mt-2">
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
