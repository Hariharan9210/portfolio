import { motion } from 'framer-motion';
import { Code2, GraduationCap, Rocket } from 'lucide-react';

const stats = [
  { icon: GraduationCap, label: 'Recent Graduate', value: 'Computer Science' },
  { icon: Code2, label: 'Core Stack', value: 'MongoDB · Express · React · Node' },
  { icon: Rocket, label: 'Focus', value: 'Full Stack Web Apps' },
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">About</div>
          <h2 className="section-title">A little about my journey.</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56 }} className="about-grid">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}
          >
            I'm a recent graduate with a passion for building things that live
            on the internet. My journey into web development started with
            curiosity about how websites work, and turned into a deep focus on
            the MERN stack — MongoDB, Express.js, React, and Node.js.
            <br />
            <br />
            I enjoy the full lifecycle of a product: designing the data model,
            building the API, and crafting the interface that people actually
            touch. I'm looking for a team where I can keep learning while
            contributing real, shippable work from day one.
          </motion.p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass"
                style={{
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(34,211,238,0.25))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <stat.icon size={20} color="var(--cyan)" />
                </div>
                <div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {stat.label}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 500, marginTop: 2 }}>{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
