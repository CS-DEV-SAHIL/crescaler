import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';

const servicesLinks = [
  { label: 'Design', href: '/services/designing', desc: 'Brand, UI/UX & Visual' },
  { label: 'Marketing', href: '/services/marketing', desc: 'Growth & Performance' },
  { label: 'AI Automation', href: '/services/ai-automation', desc: 'Workflows & Intelligence' },
];

const navLinks = [
  { label: 'Work', href: '/work' },
  { label: 'Career', href: '/career' },
  { label: 'Blog', href: '/blog' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'hsl(0 0% 100% / 0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid hsl(0 0% 90%)' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-base transition-transform duration-300 group-hover:scale-105"
                style={{ background: 'hsl(68 100% 50%)', color: 'hsl(0 0% 5.5%)' }}
              >
                A
              </div>
              <span className="font-bold text-[1.1rem] tracking-tight text-foreground">
                Axiom
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium text-foreground/75 hover:text-foreground hover:bg-secondary transition-all duration-200">
                  Services
                  <ChevronDown
                    className="w-3.5 h-3.5 transition-transform duration-200"
                    style={{ transform: servicesOpen ? 'rotate(180deg)' : 'rotate(0)' }}
                  />
                </button>

                {/* Dropdown */}
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200"
                  style={{
                    opacity: servicesOpen ? 1 : 0,
                    pointerEvents: servicesOpen ? 'all' : 'none',
                    transform: servicesOpen
                      ? 'translateX(-50%) translateY(0)'
                      : 'translateX(-50%) translateY(-6px)',
                  }}
                >
                  <div
                    className="bg-background rounded-2xl p-2 min-w-[240px]"
                    style={{ boxShadow: 'var(--shadow-lg)', border: '1px solid hsl(var(--border))' }}
                  >
                    {servicesLinks.map((s) => (
                      <Link
                        key={s.href}
                        to={s.href}
                        className="flex flex-col px-4 py-3 rounded-xl hover:bg-secondary transition-colors duration-150 group/item"
                      >
                        <span className="font-semibold text-sm text-foreground group-hover/item:text-foreground">
                          {s.label}
                        </span>
                        <span className="text-xs text-muted-foreground mt-0.5">{s.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="px-4 py-2 rounded-full text-sm font-medium text-foreground/75 hover:text-foreground hover:bg-secondary transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link to="/contact" className="btn-accent text-sm py-2.5 px-5">
                Start a Project
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className="fixed inset-0 z-40 bg-background md:hidden transition-all duration-300 flex flex-col"
        style={{
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'all' : 'none',
          transform: mobileOpen ? 'translateY(0)' : 'translateY(-8px)',
        }}
      >
        <div className="h-18" /> {/* Spacer for navbar */}
        <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-2">
          <p className="section-label mb-4">Services</p>
          {servicesLinks.map((s) => (
            <Link
              key={s.href}
              to={s.href}
              className="flex flex-col py-4 border-b border-border"
            >
              <span className="font-semibold text-lg text-foreground">{s.label}</span>
              <span className="text-sm text-muted-foreground">{s.desc}</span>
            </Link>
          ))}
          <div className="h-4" />
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="py-4 text-lg font-semibold text-foreground border-b border-border"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-8">
            <Link to="/contact" className="btn-accent w-full justify-center">
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
