import { motion } from 'motion/react';

const categories = [
  {
    label: 'Product Leadership',
    color: 'var(--primary)',
    soft: 'var(--primary-soft)',
    border: 'var(--primary-border)',
    dot: '#3b82f6',
    skills: [
      'Product Strategy', 'Product Discovery', 'Product Vision', 'Product Roadmapping',
      'UX Strategy', 'Customer Experience Design', 'Service Design', 'Design Leadership',
    ],
  },
  {
    label: 'UX & Research',
    color: '#f0a050',
    soft: 'var(--amber-soft)',
    border: 'var(--amber-border)',
    dot: '#f0a050',
    skills: [
      'User Research', 'Information Architecture', 'Interaction Design', 'Journey Mapping',
      'Wireframing', 'Prototyping', 'Design Thinking', 'Usability Testing',
    ],
  },
  {
    label: 'Enterprise & SaaS',
    color: '#22c55e',
    soft: 'var(--green-soft)',
    border: 'var(--green-border)',
    dot: '#22c55e',
    skills: [
      'Enterprise SaaS Platforms', 'B2B Applications', 'PLM Systems', 'ERP Modernisation',
      'Claims Management', 'Decision Intelligence', 'AI-powered Dashboards', 'FinTech',
    ],
  },
  {
    label: 'Design Operations',
    color: '#0891b2',
    soft: 'var(--cyan-soft)',
    border: 'var(--cyan-border)',
    dot: '#0891b2',
    skills: [
      'Design Systems', 'Design Governance', 'Accessibility (WCAG 2.1)', 'Design QA',
      'UX Metrics', 'Product Analytics', 'A/B Testing', 'Design Sprints',
    ],
  },
  {
    label: 'AI & Innovation',
    color: '#db2777',
    soft: 'rgba(219,39,119,0.08)',
    border: 'rgba(219,39,119,0.22)',
    dot: '#db2777',
    skills: [
      'Generative AI', 'Agentic AI', 'AI Product Design', 'Prompt Engineering',
      'Human-AI Interaction', 'AI Workflow Automation', 'AI UX Patterns', 'AI Governance',
    ],
  },
  {
    label: 'Leadership & Collaboration',
    color: '#f0a050',
    soft: 'var(--amber-soft)',
    border: 'var(--amber-border)',
    dot: '#f0a050',
    skills: [
      'Team Mentoring', 'Stakeholder Management', 'Cross-functional Leadership',
      'Executive Presentations', 'Agile/Scrum', 'Design Reviews', 'Workshop Facilitation',
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-36 border-t" style={{ borderColor: 'var(--color-border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-6 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-label text-xs tracking-[0.25em]" style={{ color: 'var(--primary)' }}>02</span>
          <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
          <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
            Core Competencies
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
            Skills &amp; <span style={{ color: 'var(--primary)' }}>expertise</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: ci * 0.07 }}
              className="rounded-xl border p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-0.5"
              style={{ background: 'var(--card)', borderColor: 'var(--color-border-subtle)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: cat.dot, boxShadow: `0 0 8px ${cat.dot}60` }}
                />
                <p className="font-label text-xs tracking-wider uppercase" style={{ color: cat.color }}>
                  {cat.label}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1.5 rounded-md border transition-colors duration-200 hover:text-foreground"
                    style={{
                      background: 'var(--color-surface-hover)',
                      borderColor: 'var(--color-border-subtle)',
                      color: 'var(--color-body)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
