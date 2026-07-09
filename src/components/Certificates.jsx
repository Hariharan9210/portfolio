import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import TiltCard from './TiltCard';

// TODO: Replace with your real certificates.
// Put certificate images in /public/certificates/ and set `image` to that path,
// e.g. image: '/certificates/mongodb-university.png'
const certificates = [
  {
    title: 'Introduction to AI',
    issuer: 'Google(coursera)',
    date: '2025',
    image: './certificates/Introduction_to_AI.jpg',
  },
  {
    title: 'Artificial Intelligence in Industrial and Management Engineering ',
    issuer: 'NPTEL',
    date: '2025',
    image: './certificates/ainptel.jpg',
  },
  {
    title: 'Programming in Java',
    issuer: 'NPTEL',
    date: '2024',
    image: './certificates/java.jpg',
  },
  {
    title: 'Python for Data Science,AI and Development',
    issuer: 'Google(coursera)',
    date: '2025',
    image: './certificates/python.jpg',
  },
];

function CertFrame({ image, title }) {
  if (image) {
    return (
      <img
        src={image}
        alt={title}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    );
  }
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(34,211,238,0.1))',
      }}
    >
      <Award size={30} color="var(--cyan)" style={{ opacity: 0.8 }} />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>
        certificate preview
      </span>
    </div>
  );
}

export default function Certificates() {
  return (
    <section id="certificates">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">Certificates</div>
          <h2 className="section-title">Courses & credentials.</h2>
          <p className="section-sub">
            Certifications I've earned along the way 
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 22 }} className="cert-grid">
          {certificates.map((cert, i) => (
            <TiltCard
              key={cert.title}
              as={motion.div}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass"
              style={{ padding: 18 }}
            >
              {/* Framed certificate image */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '4 / 3',
                  borderRadius: 12,
                  overflow: 'hidden',
                  marginBottom: 18,
                  padding: 8,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 6,
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.2)',
                  }}
                >
                  <CertFrame image={cert.image} title={cert.title} />
                </div>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  marginBottom: 6,
                  lineHeight: 1.3,
                }}
              >
                {cert.title}
              </h3>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12.5,
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                <span>{cert.issuer}</span>
                <span style={{ color: 'var(--text-muted)' }}>&middot;</span>
                <span style={{ color: 'var(--text-muted)' }}>{cert.date}</span>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 680px) {
          .cert-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}