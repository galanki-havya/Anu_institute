import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { MessageCircle, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import site from "@/data/site";

export function FloatingActions() {
  const { scrollY } = useScroll();
  const [showSticky, setShowSticky] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setShowSticky(v > 500);
  });

  return (
    <>
      {/* Sticky Admissions CTA */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:block"
          >
            <Link
              to="/admissions"
              className="btn-glow inline-flex items-center gap-2 gradient-gold text-navy font-semibold px-6 py-3 rounded-full shadow-[var(--shadow-gold)] pulse-ring"
            >
              <GraduationCap size={18} /> Admissions Open — Apply Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp */}
      <motion.a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.15, rotate: 8 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl pulse-ring"
        style={{ backgroundColor: "#25D366" }}
        aria-label="WhatsApp us"
      >
        <MessageCircle size={26} />
      </motion.a>
    </>
  );
}
