import { motion } from 'motion/react';
import { BadgeCheck } from 'lucide-react';

const certs = [
  {
    title: 'IBM Enterprise Design Thinking Practitioner',
    issuer: 'IBM',
    colorHex: '#3b82f6',
    color: 'var(--primary)',
    soft: 'var(--primary-soft)',
    border: 'var(--primary-border)',
    gradient: 'var(--primary)',
    description: 'Applied design thinking frameworks to enterprise product challenges at scale.',
  },
  {
    title: 'Google UX Design Professional Certificate',
    issuer: 'Google',
    colorHex: '#f0a050',
    color: '#f0a050',
    soft: 'var(--amber-soft)',
    border: 'var(--amber-border)',
    gradient: '#f0a050',
    description: 'Comprehensive UX design skills covering research, wireframing, prototyping, and testing.',
  },
  {
    title: 'Google Generative AI Advanced',
    issuer: 'Google',
    colorHex: '#22c55e',
    color: '#22c55e',
    soft: 'var(--green-soft)',
    border: 'var(--green-border)',
    gradient: '#22c55e',
    description: 'Advanced Generative AI concepts and applications for enterprise product design.',
  },
  {
    title: 'AI for UX Design',
    issuer: 'Industry Certification',
    colorHex: '#0891b2',
    color: '#0891b2',
    soft: 'var(--cyan-soft)',
    border: 'var(--cyan-border)',
    gradient: '#0891b2',
    description: 'Integrating AI capabilities and patterns into user experience design workflows.',
  },
  {
    title: 'Stanford UI/UX Design for AI Products',
    issuer: 'Stanford University',
    colorHex: '#db2777',
    color: '#db2777',
    soft: 'rgba(219,39,119,0.08)',
    border: 'rgba(219,39,119,0.22)',
    gradient: '#db2777',
    description: 'Designing intuitive and responsible AI-powered product interfaces.',
  },
  {
    title: 'IxDF AI for Designers',
    issuer: 'Interaction Design Foundation',
    colorHex: '#f0a050',
    color: '#f0a050',
    soft: 'var(--amber-soft)',
    border: 'var(--amber-border)',
    gradient: '#f0a050',
    description: 'Practical AI frameworks and mental models for interaction designers.',
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 lg:py-36 border-t" style={{ borderColor: 'var(--color-border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-6 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-label text-xs tracking-[0.25em]" style={{ color: 'var(--primary)' }}>07</span>
          <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
          <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
            Certifications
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
            Credentials &amp; <span style={{ color: 'var(--primary)' }}>learning</span>
          </h2>
          <p className="mt-4 max-w-xl text-base" style={{ color: 'var(--muted-foreground)' }}>
            Continuously investing in skills at the intersection of AI, design, and enterprise product strategy.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="rounded-xl border p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'var(--card)', borderColor: 'var(--color-border-subtle)' }}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: cert.soft, border: `1px solid ${cert.border}` }}
                >
                  <BadgeCheck size={18} style={{ color: cert.color }} />
                </div>
                <span className="font-label text-xs" style={{ color: cert.color }}>
                  {cert.issuer}
                </span>
              </div>

              <h3
                className="font-display leading-snug text-foreground"
                style={{ fontSize: '1rem', fontWeight: 700 }}
              >
                {cert.title}
              </h3>

              <p className="text-xs leading-relaxed flex-1" style={{ color: 'var(--color-body)' }}>
                {cert.description}
              </p>

              <div
                className="h-px mt-1"
                style={{ background: `linear-gradient(to right, ${cert.colorHex}50, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
