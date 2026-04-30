/**
 * BranchLayout.jsx
 * Shared layout for ALL branch mini-sites.
 * Each branch passes its own theme config so the layout feels unique.
 *
 * Props:
 *   theme   - { primary, accent, gradient, badge }   CSS color strings
 *   branch  - branch data object from branches.js
 *   children
 */
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Menu, X, GraduationCap } from "lucide-react";
import { FloatingActions } from "../components/FloatingActions";
import logo from "../assets/logo.png";

export function BranchLayout({ theme = {}, branch, children }) {
  const { branchSlug } = useParams();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const {
    primary = "#001B3D",
    accent = "#D4AF37",
    navBg = "rgba(255,255,255,0.85)",
  } = theme;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const branchLinks = [
    { to: `/${branchSlug}`, label: "Home" },
    { to: `/${branchSlug}/courses`, label: "Courses" },
    { to: `/${branchSlug}/faculty`, label: "Faculty" },
    { to: `/${branchSlug}/facilities`, label: "Facilities" },
    { to: `/${branchSlug}/placements`, label: "Placements" },
    { to: `/${branchSlug}/contact`, label: "Contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen" style={{ "--branch-primary": primary, "--branch-accent": accent }}>

      {/* ── Branch top bar ── */}
      <div className="hidden md:block text-white text-xs" style={{ background: primary }}>
        <div className="container-pro flex items-center justify-between py-2">
          <Link
            to="/branches"
            className="inline-flex items-center gap-1.5 opacity-70 hover:opacity-100 transition-opacity"
          >
            <ArrowLeft size={12} />
            Back to All Branches
          </Link>
          {branch && (
            <span className="opacity-60 tracking-wide">{branch.name}</span>
          )}
        </div>
      </div>

      {/* ── Branch navbar ── */}
      <header
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? navBg : "rgba(255,255,255,0.5)",
          backdropFilter: "blur(16px)",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.08)" : "none",
          boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <div className="container-pro flex items-center justify-between py-3">
          {/* Logo */}
          <Link to={`/${branchSlug}`} className="flex items-center gap-3 group">
            <img src={logo} alt="ANU" width={40} height={40} className="rounded-md shadow-sm group-hover:scale-105 transition-transform" />
            <div className="leading-tight">
              <div className="font-display text-base font-bold heading-uppercase" style={{ color: primary }}>
                {branch?.short || "ANU"}
              </div>
              <div className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                {branch?.name || "ANU Educational Institutions"}
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {branchLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="relative px-3 py-2 text-sm font-medium transition-colors text-foreground/70 hover:text-navy rounded-md hover:bg-secondary"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/admissions"
              className="hidden md:inline-flex items-center gap-2 font-semibold px-5 py-2.5 rounded-full text-sm shadow-md hover:scale-105 active:scale-95 transition-transform"
              style={{ background: accent, color: primary }}
            >
              <GraduationCap size={15} />
              Apply Now
            </Link>

            <button
              className="lg:hidden p-2 rounded-md hover:bg-secondary transition"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              style={{ color: primary }}
            >
              <motion.div initial={false} animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.2 }}>
                {open ? <X /> : <Menu />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-border bg-white"
            >
              <div className="container-pro py-4 flex flex-col gap-1">
                <Link
                  to="/branches"
                  onClick={() => setOpen(false)}
                  className="py-2 px-3 rounded-md text-sm font-medium text-muted-foreground flex items-center gap-2"
                >
                  <ArrowLeft size={14} /> All Branches
                </Link>
                {branchLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="py-2 px-3 rounded-md text-sm font-medium text-foreground/70 hover:bg-secondary hover:text-navy transition"
                  >
                    {l.label}
                  </Link>
                ))}
                <Link
                  to="/admissions"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex justify-center font-semibold px-5 py-2.5 rounded-full text-sm"
                  style={{ background: accent, color: primary }}
                >
                  Apply Now
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* ── Page content ── */}
      <main className="flex-1">{children}</main>

      {/* ── Branch footer ── */}
      <footer className="text-white pt-12 pb-8" style={{ background: primary }}>
        <div className="container-pro">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-display text-xl mb-3" style={{ color: accent }}>
                {branch?.short}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{branch?.tagline}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-white/90">Quick Links</h4>
              <ul className="space-y-2 text-sm text-white/60">
                {branchLinks.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-white/90">Courses</h4>
              <ul className="space-y-2 text-sm text-white/60">
                {branch?.courses?.slice(0, 5).map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/40">
            <p>© {new Date().getFullYear()} {branch?.name} — ANU Educational Institutions</p>
            <p className="mt-1">
              <Link to="/" className="hover:text-white/70 transition-colors">ANU Main Site</Link>
              {" · "}
              <Link to="/branches" className="hover:text-white/70 transition-colors">All Branches</Link>
            </p>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </div>
  );
}
