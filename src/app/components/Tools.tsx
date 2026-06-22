import { motion } from 'motion/react';

const toolGroups = [
  {
    category: 'Design',
    colorHex: '#3b82f6',
    color: 'var(--primary)',
    soft: 'var(--primary-soft)',
    tools: ['Figma', 'FigJam', 'Adobe XD', 'Photoshop', 'Illustrator'],
  },
  {
    category: 'AI & Automation',
    colorHex: '#f0a050',
    color: '#f0a050',
    soft: 'var(--amber-soft)',
    tools: ['Google Stitch', 'Figma Make', 'ChatGPT', 'Claude', 'Gemini', 'Galileo AI', 'Midjourney', 'UX Pilot', 'Flowstep'],
  },
  {
    category: 'Research',
    colorHex: '#22c55e',
    color: '#22c55e',
    soft: 'var(--green-soft)',
    tools: ['Maze', 'Miro', 'Mural', 'Dovetail'],
  },
  {
    category: 'Collaboration',
    colorHex: '#0891b2',
    color: '#0891b2',
    soft: 'var(--cyan-soft)',
    tools: ['Jira', 'Confluence', 'Azure DevOps', 'Slack'],
  },
];

export function Tools() {
  return (
    <section id="tools" className="py-24 lg:py-36 border-t" style={{ borderColor: 'var(--color-border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-6 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-label text-xs tracking-[0.25em]" style={{ color: 'var(--primary)' }}>06</span>
          <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
          <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
            Tools & Technologies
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
            My <span style={{ color: 'var(--primary)' }}>toolkit</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {toolGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="rounded-xl border p-6 flex flex-col gap-5"
              style={{ background: 'var(--card)', borderColor: 'var(--color-border-subtle)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: group.colorHex, boxShadow: `0 0 8px ${group.colorHex}60` }}
                />
                <p className="font-label text-xs tracking-wider uppercase" style={{ color: group.color }}>
                  {group.category}
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                {group.tools.map((tool, ti) => (
                  <motion.div
                    key={tool}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: gi * 0.06 + ti * 0.04 }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200"
                    style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
                  >
                    <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: group.colorHex }} />
                    <span className="text-sm text-foreground">{tool}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
