import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTASection({
  title = "Begin Your Journey at ANU",
  subtitle = "Limited seats — secure your future with India's most trusted job-oriented programs.",
  ctaLabel = "Apply for Admission",
}) {
  return (
    <section className="container-pro my-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-3xl gradient-navy px-6 py-12 md:px-12 md:py-16 text-center text-white shadow-elegant"
      >
        {/* 🔥 Glow background */}
        <div className="absolute inset-0 gradient-overlay opacity-80" />

        {/* 🔥 Animated blobs */}
        <motion.div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold/20 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gold/10 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 🔥 Grid overlay */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Badge */}
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-gold font-semibold">
            Admissions Open
          </span>

          {/* Title */}
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold leading-tight">
            {title}
          </h2>

          {/* Subtitle */}
          <p className="mt-4 text-white/80 text-sm md:text-lg">
            {subtitle}
          </p>

          {/* CTA */}
          <div className="mt-8 flex justify-center">
            <Link
              to="/admissions"
              className="group btn-glow inline-flex items-center gap-2 gradient-gold text-navy font-semibold px-8 py-4 rounded-full shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-105"
            >
              {ctaLabel}
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
