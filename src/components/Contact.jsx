import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="glass"
          style={{
            padding: 'clamp(40px, 6vw, 72px)',
            textAlign: 'center',
            background:
              'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(34,211,238,0.06))',
          }}
        >
          <div className="eyebrow" style={{ justifyContent: 'center' }}>
            Contact
          </div>
          <h2
            className="section-title"
            style={{ maxWidth: 600, margin: '0 auto 16px' }}
          >
            Let's build something together.
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              maxWidth: 480,
              margin: '0 auto 40px',
              lineHeight: 1.7,
            }}
          >
            I'm currently open to new grad and full-stack roles. Reach out and
            I'll get back to you within a day or two.
          </p>

          <a
            href="mailto:harij9210@gmail.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '16px 32px',
              borderRadius: 100,
              background: 'linear-gradient(135deg, var(--indigo), var(--cyan))',
              color: '#0a0e1a',
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              fontWeight: 500,
              marginBottom: 36,
            }}
          >
            <Mail size={16} /> harij9210@gmail.com
          </a>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
            {[
              { icon: Github, label: 'GitHub', href: 'https://github.com/Hariharan9210' },
              { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/hari-haran9210-m/' },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 13,
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-secondary)',
                  padding: '10px 16px',
                  borderRadius: 100,
                  border: '1px solid var(--glass-border)',
                }}
              >
                <Icon size={14} /> {label} <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
