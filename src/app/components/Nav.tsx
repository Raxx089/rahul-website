import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon } from 'lucide-react';

interface NavProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'AI & Innovation', href: '#ai' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Nav({ isDark, onToggleTheme }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? isDark
            ? 'rgba(9,9,15,0.88)'
            : 'rgba(244,247,255,0.9)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-border-subtle)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 xl:px-12 h-16 lg:h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo('#hero')}
          className="font-label text-xs tracking-[0.3em] uppercase transition-opacity hover:opacity-70 text-foreground"
        >
          RS<span style={{ color: 'var(--primary)' }}>.</span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-sm transition-colors duration-200 hover:text-foreground"
              style={{ color: 'var(--muted-foreground)' }}
            >
              {l.label}
            </button>
          ))}

          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-200 hover:scale-105"
            style={{
              borderColor: 'var(--color-border-subtle)',
              background: 'var(--primary-soft)',
              color: 'var(--primary)',
            }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <button
            onClick={() => scrollTo('#contact')}
            className="text-sm px-5 py-2.5 rounded-md transition-all duration-200 hover:opacity-85 hover:-translate-y-0.5 font-medium"
            style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
          >
            Hire Me
          </button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-lg flex items-center justify-center border"
            style={{ borderColor: 'var(--color-border-subtle)', color: 'var(--primary)' }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button
            className="flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
          >
            <span
              className="block h-px w-5 bg-foreground transition-all duration-300 origin-center"
              style={{ transform: open ? 'rotate(45deg) translateY(4px)' : 'none' }}
            />
            <span
              className="block h-px w-5 bg-foreground transition-all duration-300"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="block h-px w-5 bg-foreground transition-all duration-300 origin-center"
              style={{ transform: open ? 'rotate(-45deg) translateY(-4px)' : 'none' }}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t"
            style={{ background: 'var(--background)', borderColor: 'var(--color-border-subtle)' }}
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="text-left text-sm transition-colors hover:text-foreground"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo('#contact')}
                className="text-sm px-5 py-2.5 rounded-md w-fit font-medium"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
