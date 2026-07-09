import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const codeLines = [
  { text: "const developer = {", color: 'var(--text-secondary)' },
  { text: "  name: 'Hariharan M',", indent: 1 },
  { text: "  role: 'Full Stack Developer',", indent: 1 },
  { text: "  stack: ['MongoDB', 'Express',", indent: 1 },
  { text: "          'React', 'Node.js'],", indent: 1 },
  { text: "  status: 'Open to work',", indent: 1, highlight: true },
  { text: "};", color: 'var(--text-secondary)' },
];

function TypedCode() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= codeLines.length) return;
    const timer = setTimeout(() => setVisibleLines((v) => v + 1), 220);
    return () => clearTimeout(timer);
  }, [visibleLines]);

  return (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', lineHeight: 1.85 }}>
      {codeLines.slice(0, visibleLines).map((line, i) => (
        <div
          key={i}
          style={{
            paddingLeft: line.indent ? 16 : 0,
            color: line.highlight ? 'var(--cyan)' : line.color || 'var(--text-primary)',
          }}
        >
          {line.text}
        </div>
      ))}
      {visibleLines < codeLines.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
          style={{ display: 'inline-block', width: 8, height: 14, background: 'var(--cyan)' }}
        />
      )}
    </div>
  );
}

function PhotoOrb() {
  const [src, setSrc] = useState('/profile.jpg');

  return (
    <motion.div
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      style={{ position: 'relative', width: 190, height: 190, flexShrink: 0 }}
    >
      {/* Rotating gradient ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: -6,
          borderRadius: '50%',
          background: 'conic-gradient(from 0deg, var(--indigo), var(--cyan), var(--violet-glow), var(--indigo))',
          filter: 'blur(1px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '4px solid var(--bg-base)',
          boxShadow: '0 0 40px rgba(99,102,241,0.35)',
        }}
      >
        <img
          src={src}
          onError={() => setSrc('/prophoto.jpeg')}
          alt="Profile photo"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section
      id="hero"
      ref={ref}
      style={{ paddingTop: 160, paddingBottom: 100, minHeight: '92vh', display: 'flex', alignItems: 'center' }}
    >
      <motion.div className="container" style={{ y: parallaxY, opacity: parallaxOpacity }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: 48,
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left: text */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              style={{ marginBottom: 28 }}
            >
              <PhotoOrb />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="eyebrow"
            >
              Available for new opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(2.6rem, 5.5vw, 4.2rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                marginBottom: 24,
              }}
            >
              Hariharan M
              <br />
              {' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--indigo), var(--cyan))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Full Stack Developer
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.1rem',
                lineHeight: 1.7,
                maxWidth: 460,
                marginBottom: 36,
              }}
            >
              Recent graduate and Full Stack Developer specializing in MongoDB,
              Express, React, and Node.js. I turn ideas into fast, reliable,
              production-ready web applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}
            >
              <a
                href="#projects"
                className="glass"
                style={{
                  padding: '14px 28px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  background: 'linear-gradient(135deg, var(--indigo), var(--cyan))',
                  color: '#0a0e1a',
                  fontWeight: 500,
                  border: 'none',
                }}
              >
                View my work <ArrowDown size={15} />
              </a>

              <div style={{ display: 'flex', gap: 10 }}>
                {[
                  { icon: Github, href: 'https://github.com/Hariharan9210' },
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/hari-haran9210-m/' },
                  { icon: Mail, href: 'mailto:harij9210@gmail.com.com' },
                ].map(({ icon: Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass"
                    style={{
                      width: 46,
                      height: 46,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-secondary)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--cyan)';
                      e.currentTarget.style.borderColor = 'var(--glass-border-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--text-secondary)';
                      e.currentTarget.style.borderColor = 'var(--glass-border)';
                    }}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: terminal card */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            whileHover={{ rotate: 0, y: -4 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass"
            style={{ padding: 0, overflow: 'hidden' }}
          >
            <div
              style={{
                display: 'flex',
                gap: 8,
                padding: '14px 20px',
                borderBottom: '1px solid var(--glass-border)',
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f57' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#febc2e' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#28c840' }} />
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                }}
              >
                profile.js
              </span>
            </div>
            <div style={{ padding: 28, minHeight: 220 }}>
              <TypedCode />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 860px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
