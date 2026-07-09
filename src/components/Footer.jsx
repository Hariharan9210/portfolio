export default function Footer() {
  return (
    <footer style={{ padding: '32px 0', borderTop: '1px solid var(--glass-border)' }}>
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          fontFamily: 'var(--font-mono)',
          fontSize: 12,
          color: 'var(--text-muted)',
        }}
      >
        <span>&copy; {new Date().getFullYear()} Hariharan M. Built with React &amp; Framer Motion.</span>
        <span>MERN Stack Developer</span>
      </div>
    </footer>
  );
}
