import { motion } from "framer-motion";
import {
  Beaker,
  BookOpen,
  Building,
  Bus,
  Cpu,
  Dumbbell,
  Home,
  Wifi,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { WaveDivider } from "@/components/WaveDivider";

const items = [
  {
    icon: Beaker,
    title: "Modern Labs",
    desc: "Pathology, radiology, robotics, electronics & simulation labs.",
  },
  {
    icon: Home,
    title: "Hostel & Mess",
    desc: "Separate, secure boys' & girls' hostels with hygienic mess.",
  },
  {
    icon: BookOpen,
    title: "Digital Library",
    desc: "10,000+ titles, journals & online research databases.",
  },
  {
    icon: Cpu,
    title: "Smart Classrooms",
    desc: "Interactive boards, projectors, recorded lectures.",
  },
  {
    icon: Dumbbell,
    title: "Sports Complex",
    desc: "Cricket, volleyball, badminton, gym & yoga.",
  },
  {
    icon: Building,
    title: "Auditorium",
    desc: "500-seat AC auditorium for events & seminars.",
  },
  {
    icon: Bus,
    title: "Transport",
    desc: "College buses across all major Tirupati routes.",
  },
  {
    icon: Wifi,
    title: "Campus Wi-Fi",
    desc: "High-speed internet across campuses & hostels.",
  },
];

function FacilitiesPage() {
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
            Infrastructure
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easing }}
            className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight"
          >
            Campus{" "}
            <span className="text-gradient-gold drop-shadow-sm">
              Facilities
            </span>
          </motion.h1>
        </div>

        <div className="absolute bottom-0 left-0 w-full translate-y-[1px]">
          <WaveDivider fill="var(--background)" />
        </div>
      </section>

      {/* GRID */}
      <section className="container-pro py-16">
        <SectionHeading
          eyebrow="What we offer"
          title="Built for Serious Learners"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center text-navy">
                <f.icon size={22} />
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-navy heading-uppercase">
                {f.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="py-14">
        <CTASection />
      </div>
    </>
  );
}

export default FacilitiesPage;
