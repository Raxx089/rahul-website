import { motion } from 'motion/react';
import { MapPin, Briefcase, Award } from 'lucide-react';

const metrics = [
  { value: '37%', label: 'User satisfaction improvement at Accenture', soft: 'var(--primary-soft)', border: 'var(--primary-border)', color: 'var(--primary)' },
  { value: '45%', label: 'Reduction in design inconsistencies', soft: 'var(--amber-soft)', border: 'var(--amber-border)', color: '#f0a050' },
  { value: '35%', label: 'Faster design-to-development handoff', soft: 'var(--primary-soft)', border: 'var(--primary-border)', color: 'var(--primary)' },
  { value: '30%', label: 'Improvement in feature delivery speed', soft: 'var(--amber-soft)', border: 'var(--amber-border)', color: '#f0a050' },
];

const badges = [
  { icon: MapPin, label: 'Gurgaon, India' },
  { icon: Briefcase, label: 'Currently at Accenture' },
  { icon: Award, label: 'Accenture AI Client Value Award' },
];

export function About() {
  return (
    <section id="about" className="py-24 lg:py-36 border-t" style={{ borderColor: 'var(--color-border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-6 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-label text-xs tracking-[0.25em]" style={{ color: 'var(--primary)' }}>01</span>
          <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
          <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
            About
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="font-display leading-tight mb-8 text-foreground"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.75rem)', fontWeight: 700 }}
            >
              Designing the future of
              <span style={{ color: 'var(--primary)' }}> enterprise</span> experience
            </h2>
            <div className="space-y-5 mb-10" style={{ color: 'var(--color-body)', lineHeight: 1.8 }}>
              <p>
                I'm Rahul Sharma, a Lead Product Designer and UX Strategy Leader with over a decade of
                experience shaping enterprise-scale SaaS platforms, AI-powered applications, FinTech
                solutions, Insurance products, PLM systems, and ERP platforms.
              </p>
              <p>
                At Accenture, I direct end-to-end product design lifecycles — from discovery through
                delivery — establishing design systems used across multiple product teams and integrating
                AI-powered workflows that improve adoption and accelerate decision-making at scale.
              </p>
              <p>
                I'm recognised for leading AI-enabled product innovation initiatives, implementing
                Generative AI and Agentic AI workflows, mentoring design teams, and aligning executive
                stakeholders around customer-centric product strategies.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {badges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-label"
                  style={{
                    borderColor: 'var(--color-border-hover)',
                    color: 'var(--foreground)',
                    background: 'var(--primary-soft)',
                  }}
                >
                  <Icon size={12} style={{ color: 'var(--primary)' }} />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {metrics.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 lg:p-8 rounded-xl border flex flex-col gap-2 transition-all duration-300 hover:-translate-y-1"
                style={{ background: m.soft, borderColor: m.border }}
              >
                <span
                  className="font-display leading-none"
                  style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 700, color: m.color }}
                >
                  {m.value}
                </span>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                  {m.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
