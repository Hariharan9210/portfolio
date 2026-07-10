import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
  { href: "#resume", label: "Resume" },
];

const HEADER_OFFSET = 80;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setOpen(false);

    const target = document.querySelector(href);
    if (!target) return;

    setTimeout(() => {
      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        HEADER_OFFSET;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }, 150);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? "14px 0" : "24px 0",
        background: scrolled
          ? "rgba(10,14,26,0.7)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid transparent",
        transition:
          "padding 0.3s ease, background 0.3s ease, border-color 0.3s ease",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, "#hero")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "1.15rem",
            letterSpacing: "-0.02em",
            color: "inherit",
            textDecoration: "none",
          }}
        >
          <Code2 size={20} color="var(--cyan)" />
          PORTFOLIO
        </a>

        {/* Desktop Navigation */}
        <nav
          className="desktop-nav"
          style={{
            display: "flex",
            gap: 8,
          }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                color: "var(--text-secondary)",
                padding: "8px 16px",
                borderRadius: 8,
                textDecoration: "none",
                transition: "color 0.2s ease, background 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-primary)";
                e.currentTarget.style.background =
                  "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color =
                  "var(--text-secondary)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Contact Button */}
        <a
          href="#contact"
          className="desktop-nav"
          onClick={(e) => scrollToSection(e, "#contact")}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            padding: "9px 20px",
            borderRadius: 100,
            background:
              "linear-gradient(135deg, var(--indigo), var(--cyan))",
            color: "#0a0e1a",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          Get in touch
        </a>

        {/* Mobile Menu Button */}
        <button
          className="mobile-nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "white",
            cursor: "pointer",
          }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.3,
            }}
            style={{
              overflow: "hidden",
            }}
          >
            <div
              className="container"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: "16px 32px 24px",
              }}
            >
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) =>
                    scrollToSection(e, link.href)
                  }
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "15px",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    padding: "12px 0",
                    borderBottom:
                      "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }

          .mobile-nav-toggle {
            display: block !important;
          }
        }

        @media (min-width: 769px) {
          .mobile-menu {
            display: none !important;
          }
        }
      `}</style>
    </motion.header>
  );
}