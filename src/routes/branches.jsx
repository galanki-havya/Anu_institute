import { motion } from "framer-motion";
import { BranchCard } from "@/components/BranchCard";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { WaveDivider } from "@/components/WaveDivider";
import { branches } from "@/data/branches";

export default function BranchesPage() {
  const easing = [0.16, 1, 0.3, 1];

  return (
    <>
      {/* HERO */}
      <section className="relative py-20 md:py-28 gradient-navy text-white overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-gold/10 blur-[140px] rounded-full"
        />
        <div className="container-pro relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.35em] text-gold/90 font-medium"
          >
            Institutions
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easing }}
            className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight"
          >
            Our <span className="text-gradient-gold">Branches</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 text-white/70 max-w-xl mx-auto text-base md:text-lg leading-relaxed"
          >
            Each institution is a centre of excellence with dedicated faculty, modern infrastructure, and industry-aligned outcomes.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 w-full translate-y-[1px]">
          <WaveDivider fill="var(--background)" />
        </div>
      </section>

      {/* BRANCH GRID */}
      <section className="container-pro py-16">
        <SectionHeading eyebrow="Choose your path" title="Seven Institutions, One Vision" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((b, i) => (
            <BranchCard key={b.id} branch={b} index={i} />
          ))}
        </div>
      </section>

      <div className="py-14">
        <CTASection />
      </div>
    </>
  );
}
