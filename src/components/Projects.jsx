import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import TiltCard from './TiltCard';

// TODO: Replace with your real projects
const projects = [
  {
    title: "MediCare - Hospital Management System",
    description:
      "A full-stack Hospital Management System built using the MERN stack with JWT authentication, role-based access control, patient, doctor, and appointment management.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    demo: "https://hospital-management-system-5.vercel.app/",
    code: "https://github.com/Hariharan9210/hospital-management-system.git",
  },
  {
    title: "Google Extension Manager",
    description:
      "A React-based application for managing browser extensions with search, filtering, and CRUD functionality through a responsive interface.",
    tags: ["React.js", "JavaScript", "CSS", "HTML"],
    demo: "https://hariharan9210.github.io/Extensions-Manager/",
    code: "https://github.com/Hariharan9210/Extensions-Manager.git",
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio showcasing projects, technical skills, certifications, and contact information with modern UI and animations.",
    tags: ["React.js", "Tailwind CSS", "Framer Motion", "Vite"],
    demo: "portfolio-sparts1.vercel.app",
    code: "https://github.com/Hariharan9210/portfolio.git",
  },
  {
    title: "Virtual Mouse Using OpenCV",
    description:
      "A computer vision application using Python, OpenCV, and MediaPipe to control mouse movement and clicks with hand gestures.",
    tags: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    demo: "",
    code: "https://github.com/Hariharan9210/virtualmouse.git",
  },
  {
    title: "Library Management System",
    description:
      "A full-stack Library Management System developed using the MERN stack for managing books, users, borrowing, returns, and inventory with authentication.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    demo: "",
    code: "https://github.com/Hariharan9210/librarymanagement.git",
  },
    {
    title: "Skin Cancer Detection System",
    description:
      "A machine learning application that classifies skin cancer images using a CNN model trained on the HAM10000 dataset, with a Flask web interface for image prediction.",
    tags: ["Python", "TensorFlow", "Flask", "CNN"],
    demo: "",
    code: "https://github.com/yourusername/skin-cancer-detection",
  }
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">Projects</div>
          <h2 className="section-title">Things I've built.</h2>
          
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="projects-grid">
          {projects.map((project, i) => (
            <TiltCard
              key={project.title}
              as={motion.div}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="glass"
              style={{ padding: 28, display: 'flex', flexDirection: 'column' }}
            >

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  fontWeight: 600,
                  marginBottom: 10,
                }}
              >
                {project.title}
              </h3>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  lineHeight: 1.65,
                  marginBottom: 20,
                  flexGrow: 1,
                }}
              >
                {project.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      padding: '5px 10px',
                      borderRadius: 100,
                      background: 'rgba(34,211,238,0.1)',
                      color: 'var(--cyan)',
                      border: '1px solid rgba(34,211,238,0.2)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <a
                  href={project.demo}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 13,
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <ExternalLink size={14} /> Demo
                </a>
                <a
                  href={project.code}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 13,
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Github size={14} /> Code
                </a>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .projects-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 680px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
