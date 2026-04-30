import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import site from "@/data/site";
import logo from "@/assets/logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/branches", label: "Branches" },
  { to: "/courses", label: "Courses" },
  { to: "/facilities", label: "Facilities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/admissions", label: "Admissions" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="hidden md:block bg-blue-900 text-white/80 text-xs">
        <div className="container-pro flex justify-between py-2 tracking-wide">
          <span>📞 {site.phones.join("  •  ")}</span>
          <span>✉ {site.email}</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-gradient-to-r from-blue-900 to-blue-800 backdrop-blur-xl border-b border-amber-500/20 shadow-lg"
            : "bg-gradient-to-r from-blue-900/95 to-blue-800/95 backdrop-blur-md"
        }`}
      >
        <div className="container-pro flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logo} alt="ANU logo" width={44} height={44} className="rounded-md shadow-sm group-hover:scale-105 transition-transform" />
            <div className="leading-tight">
              <div className="font-display text-lg md:text-xl font-bold text-white heading-uppercase">ANU</div>
              <div className="text-[10px] md:text-[11px] tracking-[0.25em] text-white/70 uppercase">Educational Institutions</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive: active }) =>
                  `relative px-3 py-2 text-sm font-medium transition-colors rounded-md group flex flex-col items-center ${
                    active 
                      ? "text-amber-400" 
                      : "text-white/70 hover:text-white"
                  }`
                }
                children={({ isActive: active }) => (
                  <>
                    {l.label}
                    <span className={`h-0.5 w-full bg-gradient-to-r from-amber-500 to-red-500 transform origin-left transition-transform ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                  </>
                )}
              />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://educampus360.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-md text-sm transition-all duration-300"
            >
              ERP Login
            </a>

            <button
              className="lg:hidden p-2 text-white rounded-md hover:bg-white/10 transition"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              <motion.div initial={false} animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.2 }}>
                {open ? <X /> : <Menu />}
              </motion.div>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-amber-500/20 bg-gradient-to-b from-blue-900 to-blue-950"
            >
              <div className="container-pro py-4 flex flex-col gap-1">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `py-2 px-3 rounded-md text-sm font-medium transition ${
                        isActive 
                          ? "text-amber-400 bg-white/10" 
                          : "text-white/70 hover:bg-white/10 hover:text-white"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <a
                  href="https://educampus360.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex justify-center bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-md text-sm transition-all duration-300"
                >
                  ERP Login
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
