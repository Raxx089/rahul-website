import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Send, Linkedin, ExternalLink } from 'lucide-react';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1400);
  };

  const inputBase: React.CSSProperties = {
    background: 'var(--primary-soft)',
    border: '1px solid var(--color-border-subtle)',
    color: 'var(--foreground)',
    borderRadius: '0.625rem',
    padding: '0.75rem 1rem',
    width: '100%',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = 'var(--primary-border)';
  };
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = 'var(--color-border-subtle)';
  };

  return (
    <section id="contact" className="py-24 lg:py-36 border-t relative overflow-hidden" style={{ borderColor: 'var(--color-border-subtle)' }}>
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, var(--primary-glow) 0%, transparent 65%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 xl:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-label text-xs tracking-[0.25em]" style={{ color: 'var(--primary)' }}>09</span>
          <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
          <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
            Let's Connect
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="font-display leading-tight mb-6 text-foreground"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.75rem)', fontWeight: 700 }}
            >
              Let's build something{' '}
              <span style={{ color: 'var(--primary)' }}>great</span> together
            </h2>
            <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--color-body)' }}>
              Open to Lead Product Designer, UX Strategy, and AI Product Design roles across enterprise SaaS,
              FinTech, and AI-powered product organisations. Let's talk about how I can drive impact on your team.
            </p>

            <div className="flex flex-col gap-5">
              <a href="mailto:rahul.sharma@example.com" className="flex items-center gap-4 group">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                  style={{ background: 'var(--primary-soft)', border: '1px solid var(--primary-border)' }}
                >
                  <Mail size={16} style={{ color: 'var(--primary)' }} />
                </div>
                <div>
                  <p className="font-label text-xs tracking-wider uppercase mb-0.5" style={{ color: 'var(--muted-foreground)' }}>Email</p>
                  <p className="text-sm transition-colors group-hover:text-foreground" style={{ color: 'var(--color-body)' }}>
                    rahul.sharma@example.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--amber-soft)', border: '1px solid var(--amber-border)' }}
                >
                  <MapPin size={16} style={{ color: '#f0a050' }} />
                </div>
                <div>
                  <p className="font-label text-xs tracking-wider uppercase mb-0.5" style={{ color: 'var(--muted-foreground)' }}>Location</p>
                  <p className="text-sm" style={{ color: 'var(--color-body)' }}>
                    Gurgaon, India · Open to Remote & Hybrid
                  </p>
                </div>
              </div>

              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                  style={{ background: 'var(--green-soft)', border: '1px solid var(--green-border)' }}
                >
                  <Linkedin size={16} style={{ color: '#22c55e' }} />
                </div>
                <div>
                  <p className="font-label text-xs tracking-wider uppercase mb-0.5" style={{ color: 'var(--muted-foreground)' }}>LinkedIn</p>
                  <p className="text-sm flex items-center gap-1.5 transition-colors group-hover:text-foreground" style={{ color: 'var(--color-body)' }}>
                    Connect on LinkedIn <ExternalLink size={12} />
                  </p>
                </div>
              </a>
            </div>

            <div
              className="mt-12 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border font-label text-xs tracking-[0.18em] uppercase"
              style={{ borderColor: 'var(--green-border)', color: '#22c55e', background: 'var(--green-soft)' }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: '#22c55e', boxShadow: '0 0 8px #22c55e', animation: 'pulse 2s ease-in-out infinite' }}
              />
              Available for opportunities
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-2xl border p-7 lg:p-10"
            style={{ background: 'var(--card)', borderColor: 'var(--color-border-hover)' }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full py-16 text-center gap-5"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--green-soft)', border: '1px solid var(--green-border)' }}
                >
                  <Send size={24} style={{ color: '#22c55e' }} />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">Message sent!</h3>
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                  Thanks for reaching out. I'll get back to you within 24–48 hours.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="text-sm px-5 py-2.5 rounded-md border transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                  style={{ borderColor: 'var(--color-border-subtle)', color: 'var(--muted-foreground)' }}
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label text-xs tracking-wider uppercase" style={{ color: 'var(--muted-foreground)' }}>
                      Your Name
                    </label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="John Smith"
                      style={inputBase} onFocus={onFocus} onBlur={onBlur} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label text-xs tracking-wider uppercase" style={{ color: 'var(--muted-foreground)' }}>
                      Email Address
                    </label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@company.com"
                      style={inputBase} onFocus={onFocus} onBlur={onBlur} />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-label text-xs tracking-wider uppercase" style={{ color: 'var(--muted-foreground)' }}>
                    Subject
                  </label>
                  <select name="subject" value={form.subject} onChange={handleChange} required
                    style={{ ...inputBase, cursor: 'pointer' }} onFocus={onFocus} onBlur={onBlur}>
                    <option value="" style={{ background: 'var(--card)' }}>Select a topic…</option>
                    <option value="fulltime" style={{ background: 'var(--card)' }}>Full-time Opportunity</option>
                    <option value="contract" style={{ background: 'var(--card)' }}>Contract / Freelance Project</option>
                    <option value="consulting" style={{ background: 'var(--card)' }}>Design Consulting</option>
                    <option value="collaboration" style={{ background: 'var(--card)' }}>Collaboration</option>
                    <option value="other" style={{ background: 'var(--card)' }}>Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-label text-xs tracking-wider uppercase" style={{ color: 'var(--muted-foreground)' }}>
                    Message
                  </label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                    placeholder="Tell me about the role, project, or how we can collaborate…"
                    style={{ ...inputBase, resize: 'none' }} onFocus={onFocus} onBlur={onBlur} />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md text-sm font-medium transition-all duration-200 hover:opacity-88 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                  style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white" style={{ animation: 'spin 0.7s linear infinite' }} />
                      Sending…
                    </>
                  ) : (
                    <> Send Message <Send size={14} /> </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <div
        className="max-w-7xl mx-auto px-6 xl:px-12 mt-24 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ borderColor: 'var(--color-border-subtle)' }}
      >
        <span className="font-label text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--muted-foreground)' }}>
          © 2025 Rahul Sharma · Lead Product Designer
        </span>
        <span className="font-label text-xs" style={{ color: 'var(--muted-foreground)' }}>
          Designed &amp; built with Figma Make
        </span>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
    </section>
  );
}
