import { motion } from 'motion/react';
import { Zap, Brain, Cpu, TrendingUp } from 'lucide-react';

const metrics = [
  { value: '35%', label: 'Reduction in design cycle time', icon: TrendingUp },
  { value: '50%', label: 'Faster prototyping speed', icon: Zap },
  { value: '60%', label: 'Faster research synthesis', icon: Brain },
];

const capabilities = [
  'Led design initiatives for AI-powered enterprise products serving data-intensive workflows.',
  'Integrated Generative AI into product discovery, ideation, research, prototyping, and usability testing.',
  'Designed Human-in-the-Loop AI workflows ensuring transparency, trust, explainability, and user control.',
  'Developed AI-assisted dashboards delivering predictive insights and intelligent recommendations.',
  'Applied Agentic AI principles to improve enterprise productivity and decision-making.',
  'Implemented AI Governance frameworks across enterprise product design processes.',
];

const aiTools = [
  { name: 'ChatGPT', category: 'LLM' },
  { name: 'Claude', category: 'LLM' },
  { name: 'Gemini', category: 'LLM' },
  { name: 'Figma Make', category: 'Design AI' },
  { name: 'Google Stitch', category: 'Design AI' },
  { name: 'Galileo AI', category: 'Design AI' },
  { name: 'Midjourney', category: 'Image Gen' },
  { name: 'UX Pilot', category: 'UX AI' },
  { name: 'Flowstep', category: 'UX AI' },
];

export function AIInnovation() {
  return (
    <section id="ai" className="py-24 lg:py-36 border-t relative overflow-hidden" style={{ borderColor: 'var(--color-border-subtle)' }}>
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 65%)', transform: 'translate(30%, -30%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 xl:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-label text-xs tracking-[0.25em]" style={{ color: 'var(--primary)' }}>05</span>
          <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
          <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
            AI & Innovation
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
            Building the <span style={{ color: 'var(--primary)' }}>AI-native</span> future
          </h2>
          <p className="mt-4 max-w-2xl text-base" style={{ color: 'var(--muted-foreground)' }}>
            Pioneer in integrating Generative AI, Agentic AI, and Human-in-the-Loop workflows into enterprise
            product design — reducing cycle time, accelerating delivery, and unlocking new product possibilities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-3 gap-4 mb-10"
            >
              {metrics.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="p-5 rounded-xl border text-center"
                  style={{ background: 'var(--primary-soft)', borderColor: 'var(--primary-border)' }}
                >
                  <m.icon size={18} className="mx-auto mb-3" style={{ color: 'var(--primary)' }} />
                  <div
                    className="font-display leading-none mb-1.5"
                    style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--primary)' }}
                  >
                    {m.value}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                    {m.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <p className="font-label text-xs tracking-widest uppercase mb-5" style={{ color: 'var(--primary)' }}>
                Core Capabilities
              </p>
              <ul className="space-y-3">
                {capabilities.map((c, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="flex items-start gap-3 text-sm"
                    style={{ color: 'var(--color-body)' }}
                  >
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--primary)' }} />
                    {c}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div
              className="rounded-xl border p-6 lg:p-8 mb-6"
              style={{ background: 'var(--card)', borderColor: 'var(--color-border-subtle)' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Cpu size={16} style={{ color: 'var(--primary)' }} />
                <p className="font-label text-xs tracking-widest uppercase" style={{ color: 'var(--primary)' }}>
                  AI Tools in Production
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {aiTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border"
                    style={{ background: 'var(--primary-soft)', borderColor: 'var(--primary-border)' }}
                  >
                    <span className="text-sm font-medium text-foreground">{tool.name}</span>
                    <span className="font-label text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      {tool.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="rounded-xl border p-6 lg:p-8"
              style={{ background: 'var(--card)', borderColor: 'var(--color-border-subtle)' }}
            >
              <p className="font-label text-xs tracking-widest uppercase mb-5" style={{ color: '#f0a050' }}>
                Expertise Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Generative AI', 'Agentic AI', 'AI Product Design', 'Prompt Engineering',
                  'Human-AI Interaction', 'AI Workflow Automation', 'AI UX Patterns', 'AI Governance',
                  'Human-in-the-Loop', 'Explainable AI',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1.5 rounded-full font-label"
                    style={{ background: 'var(--amber-soft)', color: '#f0a050', border: '1px solid var(--amber-border)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
