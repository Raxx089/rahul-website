import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const jobs = [
  {
    company: 'Accenture',
    role: 'Lead Product Designer | AI & Enterprise SaaS',
    period: 'Nov 2021 – Present',
    location: 'Gurgaon',
    color: 'var(--primary)',
    colorHex: '#3b82f6',
    situation:
      'Enterprise customers struggled with fragmented workflows, low adoption, and inefficient decision-making across large-scale SaaS platforms.',
    actions: [
      'Directed end-to-end product design lifecycle from discovery through delivery.',
      'Defined UX strategy aligned with business objectives across FinTech, Healthcare, Insurance, and Enterprise SaaS.',
      'Established enterprise design systems used across multiple product teams.',
      'Conducted stakeholder workshops with Product Managers, Engineering Leaders, and Business Executives.',
      'Integrated AI-powered workflows and led accessibility initiatives aligned with WCAG standards.',
      'Mentored designers and promoted UX best practices across the organisation.',
    ],
    results: [
      { metric: '30%', label: 'Faster feature delivery' },
      { metric: '37%', label: 'Increase in user satisfaction' },
      { metric: '45%', label: 'Fewer design inconsistencies' },
      { metric: '35%', label: 'Faster design-to-dev handoff' },
    ],
  },
  {
    company: 'Cavision Astar Solutions',
    role: 'Product Designer – AI Analytics Platform',
    period: 'Mar 2021 – Nov 2021',
    location: 'Noida',
    color: '#f0a050',
    colorHex: '#f0a050',
    situation: 'Enterprise decision-makers faced complex, hard-to-navigate analytics dashboards that slowed decision cycles.',
    actions: [
      'Redesigned analytics dashboards for enterprise decision-makers.',
      'Simplified complex data visualisation workflows for faster comprehension.',
      'Conducted user interviews and moderated usability testing sessions.',
      'Designed intelligent alerting systems for proactive data monitoring.',
    ],
    results: [
      { metric: '40%', label: 'Faster task completion' },
      { metric: '35%', label: 'Improved dashboard usability' },
      { metric: '30%', label: 'Higher executive tool adoption' },
    ],
  },
  {
    company: 'Vaibhav Global Limited',
    role: 'Product Designer – E-Commerce Platform',
    period: 'Aug 2019 – Mar 2021',
    location: 'Jaipur',
    color: '#22c55e',
    colorHex: '#22c55e',
    situation: 'The e-commerce platform suffered from high checkout abandonment and poor mobile engagement.',
    actions: [
      'Led redesign of e-commerce customer journeys end-to-end.',
      'Improved and streamlined the checkout experience.',
      'Optimised mobile shopping flows for better usability.',
      'Conducted behavioural analysis and conversion funnel optimisation.',
    ],
    results: [
      { metric: '18%', label: 'Increase in conversion rates' },
      { metric: '22%', label: 'Reduction in checkout abandonment' },
      { metric: '28%', label: 'Improved mobile engagement' },
    ],
  },
  {
    company: 'Interlogis Technology',
    role: 'UI/UX Designer',
    period: 'Aug 2016 – Mar 2019',
    location: 'Gurgaon',
    color: '#0891b2',
    colorHex: '#0891b2',
    situation: 'Logistics and travel management platforms had complex navigation that hampered user efficiency.',
    actions: [
      'Designed logistics and travel management platforms from the ground up.',
      'Created a reusable component library to accelerate future design work.',
      'Improved information architecture across core product areas.',
    ],
    results: [
      { metric: '40%', label: 'Reduced navigation complexity' },
      { metric: '25%', label: 'Increased user efficiency' },
      { metric: '20%', label: 'Accelerated feature delivery' },
    ],
  },
];

function JobCard({ job, index }: { job: typeof jobs[0]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="relative pl-8 lg:pl-12"
    >
      <div
        className="absolute left-0 top-6 w-3 h-3 rounded-full border-2"
        style={{
          borderColor: job.colorHex,
          background: 'var(--background)',
          boxShadow: `0 0 12px ${job.colorHex}55`,
        }}
      />

      <div
        className="rounded-xl border p-6 lg:p-8 transition-all duration-300 cursor-pointer"
        style={{
          background: 'var(--card)',
          borderColor: expanded ? `${job.colorHex}40` : 'var(--color-border-subtle)',
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <span
                className="font-label text-xs tracking-wider uppercase px-2.5 py-1 rounded"
                style={{ background: `${job.colorHex}18`, color: job.color }}
              >
                {job.location}
              </span>
              <span className="font-label text-xs" style={{ color: 'var(--muted-foreground)' }}>
                {job.period}
              </span>
            </div>
            <h3
              className="font-display mb-1 text-foreground"
              style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.65rem)', fontWeight: 700 }}
            >
              {job.company}
            </h3>
            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
              {job.role}
            </p>
          </div>
          <ChevronDown
            size={18}
            className="mt-1 transition-transform duration-300 flex-shrink-0"
            style={{ color: job.color, transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
          />
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--color-border-subtle)' }}>
                <div className="mb-5">
                  <p className="font-label text-xs tracking-widest uppercase mb-2" style={{ color: job.color }}>
                    Context
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-body)' }}>
                    {job.situation}
                  </p>
                </div>

                <div className="mb-6">
                  <p className="font-label text-xs tracking-widest uppercase mb-3" style={{ color: job.color }}>
                    Key Actions
                  </p>
                  <ul className="space-y-2">
                    {job.actions.map((a, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--color-body)' }}>
                        <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: job.colorHex }} />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {job.results.map((r, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-lg text-center"
                      style={{ background: `${job.colorHex}0d`, border: `1px solid ${job.colorHex}25` }}
                    >
                      <div
                        className="font-display leading-none mb-1"
                        style={{ fontSize: '1.6rem', fontWeight: 700, color: job.color }}
                      >
                        {r.metric}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                        {r.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-36 border-t" style={{ borderColor: 'var(--color-border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-6 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-label text-xs tracking-[0.25em]" style={{ color: 'var(--primary)' }}>03</span>
          <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
          <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
            Work History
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
            10+ years of <span style={{ color: 'var(--primary)' }}>impact</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div
            className="absolute left-[5px] top-6 bottom-6 w-px"
            style={{ background: `linear-gradient(to bottom, var(--primary-border), var(--color-border-subtle) 80%, transparent)` }}
          />
          <div className="flex flex-col gap-6">
            {jobs.map((job, i) => (
              <JobCard key={job.company} job={job} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
