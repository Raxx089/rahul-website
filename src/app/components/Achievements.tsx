import { motion } from 'motion/react';
import { Trophy, Star, Users, Zap, TrendingUp, Shield } from 'lucide-react';

const highlights = [
  { icon: Trophy, label: 'Accenture AI Client Value Award', colorHex: '#f0a050', color: '#f0a050' },
  { icon: TrendingUp, label: '+37% product satisfaction (Accenture)', colorHex: '#3b82f6', color: 'var(--primary)' },
  { icon: Zap, label: '+30% design delivery velocity', colorHex: '#22c55e', color: '#22c55e' },
  { icon: Star, label: '35% faster design-to-dev cycle', colorHex: '#3b82f6', color: 'var(--primary)' },
  { icon: Users, label: 'Enterprise design systems across multiple products', colorHex: '#f0a050', color: '#f0a050' },
  { icon: Shield, label: 'Led AI transformation for enterprise clients', colorHex: '#0891b2', color: '#0891b2' },
];

const bigStats = [
  { value: '10+', label: 'Years of experience', sub: 'across enterprise SaaS, AI & FinTech', colorHex: '#3b82f6', color: 'var(--primary)', soft: 'var(--primary-soft)', border: 'var(--primary-border)' },
  { value: '5+', label: 'Industries served', sub: 'FinTech, Insurance, Healthcare, PLM, ERP', colorHex: '#f0a050', color: '#f0a050', soft: 'var(--amber-soft)', border: 'var(--amber-border)' },
  { value: '4', label: 'Major companies', sub: 'Accenture, Cavision, VGL, Interlogis', colorHex: '#22c55e', color: '#22c55e', soft: 'var(--green-soft)', border: 'var(--green-border)' },
  { value: '6', label: 'AI certifications', sub: 'Google, IBM, Stanford, IxDF', colorHex: '#0891b2', color: '#0891b2', soft: 'var(--cyan-soft)', border: 'var(--cyan-border)' },
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 lg:py-36 border-t" style={{ borderColor: 'var(--color-border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-6 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-label text-xs tracking-[0.25em]" style={{ color: 'var(--primary)' }}>08</span>
          <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
          <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
            Key Achievements
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <h2
            className="font-display leading-tight text-foreground"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', fontWeight: 700 }}
          >
            Measured <span style={{ color: 'var(--primary)' }}>impact</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14"
        >
          {bigStats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-xl border p-6 lg:p-7 text-center"
              style={{ background: s.soft, borderColor: s.border }}
            >
              <div
                className="font-display leading-none mb-2"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 700, color: s.color }}
              >
                {s.value}
              </div>
              <p className="text-sm font-medium mb-1 text-foreground">{s.label}</p>
              <p className="font-label text-xs" style={{ color: 'var(--muted-foreground)' }}>
                {s.sub}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="flex items-center gap-4 px-5 py-4 rounded-xl border transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: 'var(--card)', borderColor: 'var(--color-border-subtle)' }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${h.colorHex}18` }}
              >
                <h.icon size={16} style={{ color: h.color }} />
              </div>
              <p className="text-sm text-foreground">{h.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
