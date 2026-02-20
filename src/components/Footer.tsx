import { Link } from 'react-router-dom';
import { ArrowUpRight, Twitter, Linkedin, Instagram, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top CTA banner */}
        <div className="py-16 border-b border-background/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="text-background/50 text-sm font-medium uppercase tracking-widest mb-3">
                Ready to start?
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-background leading-tight">
                Let's build something<br />
                <span style={{ color: 'hsl(68 100% 50%)' }}>remarkable.</span>
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 font-semibold text-foreground rounded-full px-7 py-3.5 transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 shrink-0"
              style={{ background: 'hsl(68 100% 50%)' }}
            >
              Start a Project <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-base"
                style={{ background: 'hsl(68 100% 50%)', color: 'hsl(0 0% 5.5%)' }}
              >
                A
              </div>
              <span className="font-bold text-lg tracking-tight">Axiom</span>
            </div>
            <p className="text-background/50 text-sm leading-relaxed max-w-[200px]">
              Premium digital services for brands that demand excellence.
            </p>
            <div className="flex gap-3 mt-6">
              {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-background/15 flex items-center justify-center text-background/50 hover:text-background hover:border-background/40 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-background/40 text-xs font-semibold uppercase tracking-widest mb-5">
              Services
            </p>
            <ul className="flex flex-col gap-3">
              {['Designing', 'Marketing', 'AI Automation'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/services/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-background/70 hover:text-background text-sm transition-colors duration-150"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-background/40 text-xs font-semibold uppercase tracking-widest mb-5">
              Company
            </p>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Work', href: '/work' },
                { label: 'Career', href: '/career' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-background/70 hover:text-background text-sm transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-background/40 text-xs font-semibold uppercase tracking-widest mb-5">
              Contact
            </p>
            <ul className="flex flex-col gap-3 text-sm text-background/70">
              <li>hello@axiom.studio</li>
              <li>+1 (555) 000-0000</li>
              <li className="leading-relaxed">
                123 Design Avenue<br />San Francisco, CA
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-background/35 text-xs">
            © 2024 Axiom Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-background/35 hover:text-background/60 text-xs transition-colors duration-150"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
