import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase } from 'lucide-react';

// TODO: Replace with your real experience/education timeline
const timeline = [
  {
    title: 'B.Tech in Computer Science',
    org: 'Your University',
    period: '2022 — 2026',
    description: 'Graduated with a focus on web technologies, data structures, and software engineering practices.',
  },
  {
    title: 'MERN Stack Training',
    org: 'Besant Technologies , Velachery',
    period: '2026 - Present',
    description: 'Hands-on training in MongoDB, Express.js, React.js, Node.js, Git, GitHub, and real-world full-stack application development.',
  },
  {
    title: 'Full Stack Projects',
    org: 'Personal Projects',
    period: '2024 — Present',
    description: 'Developed full-stack applications including a Portfolio Website, Library Management System, and Google Extension Manager project using modern web technologies.',
  },
];

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.3'] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">Experience</div>
          <h2 className="section-title">Where I've been.</h2>
          <p className="section-sub">Education, internships, and work along the way.</p>
        </motion.div>

        <div style={{ position: 'relative', paddingLeft: 40 }}>
          {/* Track line */}
          <div
            style={{
              position: 'absolute',
              left: 8,
              top: 6,
              bottom: 6,
              width: 2,
              background: 'rgba(255,255,255,0.08)',
            }}
          />
          {/* Animated fill line */}
          <motion.div
            style={{
              position: 'absolute',
              left: 8,
              top: 6,
              width: 2,
              height: lineHeight,
              background: 'linear-gradient(var(--indigo), var(--cyan))',
              boxShadow: '0 0 12px var(--cyan)',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                style={{ position: 'relative' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: -40,
                    top: 4,
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    background: 'var(--bg-base)',
                    border: '2px solid var(--cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 12px rgba(34,211,238,0.5)',
                  }}
                >
                  <Briefcase size={9} color="var(--cyan)" />
                </div>

                <div className="glass" style={{ padding: 24 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8,
                      marginBottom: 8,
                    }}
                  >
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600 }}>
                      {item.title}
                    </h3>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        color: 'var(--cyan)',
                      }}
                    >
                      {item.period}
                    </span>
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 10, fontFamily: 'var(--font-mono)' }}>
                    {item.org}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 14.5, lineHeight: 1.65 }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
