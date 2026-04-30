import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { CourseCard } from "@/components/CourseCard";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { WaveDivider } from "@/components/WaveDivider";
import { courses } from "@/data/courses";

const categories = [
  "All",
  "Paramedical",
  "Defence",
  "Engineering",
  "Nursing",
  "Junior",
  "Degree",
  "Medical",
];

function CoursesPage() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    return filter === "All"
      ? courses
      : courses.filter((c) => c.category === filter);
  }, [filter]);

  const easing = [0.16, 1, 0.3, 1];

  return (
    <>
      {/* ================= HERO (CURVED PREMIUM) ================= */}
      <section className="relative py-20 md:py-28 gradient-navy text-white overflow-hidden">
        {/* glow */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-gold/10 blur-[140px] rounded-full"
        />

        {/* texture */}
        <motion.div
          animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]"
        />

        <div className="container-pro relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[0.35em] text-gold/90 font-medium"
          >
            Programs
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easing }}
            className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight"
          >
            All <span className="text-gradient-gold drop-shadow-sm">Courses</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 text-white/70 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            From diplomas to degrees — designed to make you employable and
            industry-ready.
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 w-full translate-y-[1px]">
          <WaveDivider fill="var(--background)" />
        </div>
      </section>

      {/* ================= FILTER + GRID ================= */}
      <section className="container-pro py-16">
        <SectionHeading
          eyebrow="Choose your path"
          title="Explore Courses by Category"
        />

        {/* FILTER BAR */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                filter === c
                  ? "gradient-gold text-navy shadow-[var(--shadow-gold)] border-transparent"
                  : "bg-white/70 backdrop-blur border-border text-muted-foreground hover:border-gold hover:text-navy hover:bg-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <CourseCard course={c} index={i} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <div className="py-14">
        <CTASection />
      </div>
    </>
  );
}

export default CoursesPage;
