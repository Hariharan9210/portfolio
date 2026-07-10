import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle2 } from 'lucide-react';

// TODO: Replace with a short list of what makes you ready to hire
const highlights = [
  'B.Tech Computer Science graduate',
  'Hands-on MERN stack projects',
  'Strong DSA & problem-solving fundamentals',
  'Available to join immediately',
];

export default function Resume() {
  return (
    <section id="resume">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="resume-grid glass"
          style={{
            padding: 'clamp(36px, 5vw, 56px)',
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: 40,
            alignItems: 'center',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(34,211,238,0.05))',
          }}
        >
          <div>
            <div className="eyebrow">Resume</div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 3vw, 2.1rem)',
                fontWeight: 600,
                marginBottom: 16,
                letterSpacing: '-0.02em',
              }}
            >
              Want the full picture?
            </h2>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1rem',
                lineHeight: 1.7,
                marginBottom: 24,
                maxWidth: 480,
              }}
            >
              Download my resume for a complete look at my education, projects, and skills.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {highlights.map((point) => (
                <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={16} color="var(--cyan)" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{point}</span>
                </div>
              ))}
            </div>
          </div>
          {/* adding resume */}
          <motion.a
            href="./public/Resume.pdf"
            download
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              padding: '32px 40px',
              borderRadius: 18,
              background: 'linear-gradient(135deg, var(--indigo), var(--cyan))',
              color: '#0a0e1a',
              flexShrink: 0,
            }}
          >
            <FileText size={32} />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Download size={14} /> Download CV
            </span>
          </motion.a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .resume-grid { grid-template-columns: 1fr !important; text-align: center; }
          .resume-grid > div:first-child > div:last-child { align-items: center; }
        }
      `}</style>
    </section>
  );
}