import { motion } from "framer-motion";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`max-w-3xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      {eyebrow && (
        <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
          {eyebrow}
        </span>
      )}

      <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-navy heading-uppercase leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-muted-foreground text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}

      <div
        className={`mt-5 h-1 w-20 gradient-gold rounded-full ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}
