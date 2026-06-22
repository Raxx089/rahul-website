import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import profilePhoto from '../../imports/Screenshot_2026-06-10_at_4.26.39_PM.png';

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '37%', label: 'User Satisfaction Uplift' },
  { value: '30%', label: 'Faster Delivery' },
  { value: '45%', label: 'Design Consistency Gain' },
];

export function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--color-border-subtle) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Gradient orbs */}
      <div
        className="absolute -top-56 -left-56 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 65%)' }}
      />
      <div
        className="absolute -bottom-48 -right-48 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--amber-soft) 0%, transparent 65%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 xl:px-12 pt-32 pb-20 w-full">
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border mb-12 font-label text-xs tracking-[0.2em] uppercase"
          style={{
            borderColor: 'var(--primary-border)',
            color: 'var(--primary)',
            background: 'var(--primary-soft)',
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: '#22c55e', boxShadow: '0 0 8px #22c55e' }}
          />
          Available for Opportunities
        </motion.div>

        {/* Two-column hero body */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left: Text content (3/5) */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <h1
                className="font-display leading-none tracking-tight mb-4 text-foreground"
                style={{ fontSize: 'clamp(3.5rem, 10vw, 8.5rem)', fontWeight: 700 }}
              >
                Rahul
                <br />
                <span style={{ color: 'var(--primary)' }}>Sharma</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-label text-xs tracking-[0.28em] uppercase mb-8"
              style={{ color: 'var(--muted-foreground)' }}
            >
              Lead Product Designer · UX Strategy Leader · AI & Enterprise SaaS · Gurgaon, India
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="max-w-xl leading-relaxed mb-12 text-base lg:text-lg"
              style={{ color: 'var(--color-body)' }}
            >
              Senior Product Designer and UX Leader with 10+ years designing enterprise-scale SaaS
              platforms, AI-powered applications, and FinTech solutions. Translating complex business
              challenges into intuitive experiences that drive adoption and revenue growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => scrollTo('#projects')}
                className="px-7 py-3.5 rounded-md text-sm font-medium transition-all duration-200 hover:opacity-88 hover:-translate-y-0.5"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                View My Work
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="px-7 py-3.5 rounded-md text-sm font-medium border transition-all duration-200 hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2"
                style={{ borderColor: 'var(--color-border-hover)', color: 'var(--foreground)' }}
              >
                Get In Touch
                <span style={{ color: 'var(--primary)' }}>→</span>
              </button>
            </motion.div>
          </div>

          {/* Right: Profile photo (2/5) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
            className="lg:col-span-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div
                className="absolute inset-0 rounded-2xl scale-105 blur-xl opacity-40 pointer-events-none"
                style={{ background: 'var(--primary-glow)' }}
              />
              {/* Photo frame */}
              <div
                className="relative rounded-2xl overflow-hidden border-2"
                style={{
                  borderColor: 'var(--primary-border)',
                  width: 'clamp(220px, 28vw, 340px)',
                  boxShadow: '0 0 60px var(--primary-glow)',
                }}
              >
                <img
                  src={profilePhoto}
                  alt="Rahul Sharma – Lead Product Designer"
                  className="w-full object-cover object-top block"
                  style={{ aspectRatio: '4/5' }}
                />
                {/* Bottom gradient overlay for dark theme */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, var(--background) 0%, transparent 100%)',
                  }}
                />
              </div>

              {/* Floating label */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2.5 rounded-xl border font-label text-xs tracking-wider"
                style={{
                  background: 'var(--card)',
                  borderColor: 'var(--primary-border)',
                  color: 'var(--primary)',
                  boxShadow: '0 8px 24px var(--primary-soft)',
                }}
              >
                Lead Product Designer · 10+ Years
              </motion.div>

              {/* Decorative dot grid */}
              <div
                className="absolute -bottom-10 -right-10 w-24 h-24 pointer-events-none opacity-30"
                style={{
                  backgroundImage: 'radial-gradient(var(--primary) 1px, transparent 1px)',
                  backgroundSize: '8px 8px',
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="grid grid-cols-2 lg:grid-cols-4 border-t border-b mt-20"
          style={{ borderColor: 'var(--color-border-subtle)' }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="py-6 px-4 lg:px-8 flex flex-col gap-1.5"
              style={{
                borderRight: i < stats.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
              }}
            >
              <span
                className="font-display leading-none"
                style={{ fontSize: 'clamp(1.8rem, 4vw, 2.75rem)', fontWeight: 700, color: 'var(--primary)' }}
              >
                {s.value}
              </span>
              <span className="font-label text-xs tracking-wider uppercase" style={{ color: 'var(--muted-foreground)' }}>
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => scrollTo('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity hover:opacity-60"
        style={{ color: 'var(--muted-foreground)' }}
      >
        <span className="font-label text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}>
          <ArrowDown size={14} />
        </motion.div>
      </motion.button>
    </section>
  );
}
