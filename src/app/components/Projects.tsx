import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'Enterprise Product Lifecycle Management',
    category: 'PLM · Enterprise SaaS',
    description:
      'End-to-end redesign of a global PLM platform handling Product Portfolio Management, New Product Introduction, and cross-functional collaboration for enterprise manufacturing clients.',
    tags: ['Product Portfolio Management', 'New Product Introduction', 'Product Development', 'Cross-functional'],
    colorHex: '#3b82f6',
    color: 'var(--primary)',
    soft: 'var(--primary-soft)',
    border: 'var(--primary-border)',
    impact: '30% faster product launch cycles',
  },
  {
    number: '02',
    title: 'AI-Powered Decision Intelligence Platform',
    category: 'AI · Analytics · FinTech',
    description:
      'Designed a predictive analytics and decision intelligence dashboard powered by AI that delivers executive insights, intelligent recommendations, and smart alerts for data-intensive enterprise workflows.',
    tags: ['Predictive Analytics', 'Executive Dashboards', 'AI Recommendations', 'Smart Alerts'],
    colorHex: '#f0a050',
    color: '#f0a050',
    soft: 'var(--amber-soft)',
    border: 'var(--amber-border)',
    impact: '40% reduction in task completion time',
  },
  {
    number: '03',
    title: 'Claims Management System',
    category: 'Insurance · Enterprise',
    description:
      'Comprehensive redesign of an insurance claims management platform covering end-to-end claim intake, fraud detection workflows, automated case management, and operational reporting.',
    tags: ['Claims Intake', 'Fraud Detection', 'Workflow Automation', 'Case Management'],
    colorHex: '#22c55e',
    color: '#22c55e',
    soft: 'var(--green-soft)',
    border: 'var(--green-border)',
    impact: '25% improvement in workflow efficiency',
  },
  {
    number: '04',
    title: 'ERP Modernisation Program',
    category: 'ERP · Enterprise Transformation',
    description:
      'Led UX strategy for a large-scale ERP modernisation initiative, transforming legacy systems into intuitive, accessible interfaces with improved operational efficiency and reporting.',
    tags: ['Legacy Transformation', 'Operational Efficiency', 'Enterprise Reporting', 'WCAG 2.1'],
    colorHex: '#0891b2',
    color: '#0891b2',
    soft: 'var(--cyan-soft)',
    border: 'var(--cyan-border)',
    impact: '45% reduction in design inconsistencies',
  },
  {
    number: '05',
    title: 'Enterprise SaaS Dashboard Suite',
    category: 'SaaS · Data Visualisation',
    description:
      'Designed a comprehensive KPI monitoring and executive insights suite featuring AI-generated summaries, rich data visualisation, and real-time performance tracking across business units.',
    tags: ['KPI Monitoring', 'Executive Insights', 'Data Visualisation', 'AI Summaries'],
    colorHex: '#db2777',
    color: '#db2777',
    soft: 'rgba(219,39,119,0.08)',
    border: 'rgba(219,39,119,0.22)',
    impact: '37% increase in executive adoption',
  },
  {
    number: '06',
    title: 'Design System Architecture',
    category: 'Design Ops · Multi-product',
    description:
      'Established and scaled enterprise design systems used across multiple product teams, implementing design tokens, governance processes, accessibility standards, and documentation.',
    tags: ['Design Tokens', 'Component Library', 'Governance', 'WCAG 2.1', 'Design QA'],
    colorHex: '#3b82f6',
    color: 'var(--primary)',
    soft: 'var(--primary-soft)',
    border: 'var(--primary-border)',
    impact: '35% faster design-to-dev handoff',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-36 border-t" style={{ borderColor: 'var(--color-border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-6 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-label text-xs tracking-[0.25em]" style={{ color: 'var(--primary)' }}>04</span>
          <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
          <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
            Major Projects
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
            Selected <span style={{ color: 'var(--primary)' }}>work</span>
          </h2>
          <p className="mt-4 max-w-xl text-base" style={{ color: 'var(--muted-foreground)' }}>
            Enterprise SaaS, AI-powered platforms, and complex B2B ecosystems designed for global organisations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.div
              key={p.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              className="group relative rounded-xl border p-6 lg:p-7 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1.5 cursor-default"
              style={{ background: 'var(--card)', borderColor: 'var(--color-border-subtle)' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${p.colorHex}40`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border-subtle)';
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-xs" style={{ color: p.color }}>
                  {p.number}
                </span>
                <span className="font-label text-xs" style={{ color: 'var(--muted-foreground)' }}>
                  {p.category}
                </span>
              </div>

              <h3
                className="font-display leading-snug text-foreground"
                style={{ fontSize: 'clamp(1.1rem, 2vw, 1.35rem)', fontWeight: 700 }}
              >
                {p.title}
              </h3>

              <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--color-body)' }}>
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded font-label"
                    style={{ background: p.soft, color: p.color, border: `1px solid ${p.border}` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div
                className="flex items-center justify-between pt-3 border-t"
                style={{ borderColor: 'var(--color-border-subtle)' }}
              >
                <span className="text-xs font-label" style={{ color: p.color }}>
                  ↑ {p.impact}
                </span>
                <ArrowUpRight size={14} style={{ color: 'var(--muted-foreground)' }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
