import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2, FlaskConical, Trophy, Users } from "lucide-react";

import { HeroSection } from "@/components/HeroSection";
import { BranchCard } from "@/components/BranchCard";
import { CourseCard } from "@/components/CourseCard";
import { CTASection } from "@/components/CTASection";
import { SectionHeading } from "@/components/SectionHeading";
import { WaveDivider } from "@/components/WaveDivider";
import { FloatingShapes } from "@/components/FloatingShapes";

import { branches } from "@/data/branches";
import { courses } from "@/data/courses";

const features = [
  { icon: Trophy, title: "100% Placement", desc: "Dedicated placement cell with hospital & industry tie-ups." },
  { icon: Building2, title: "Hostel Facility", desc: "Safe, hygienic boys' & girls' hostels with mess." },
  { icon: Users, title: "Experienced Faculty", desc: "Senior practitioners and ex-services officers." },
  { icon: FlaskConical, title: "Practical Labs", desc: "State-of-the-art labs for hands-on mastery." },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WaveDivider fill="var(--background)" className="-mt-[80px] relative z-10" />

      {/* Features */}
      <section className="container-pro py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card border border-border rounded-2xl p-6 text-center gold-glow"
            >
              <div className="mx-auto mb-4 w-12 h-12 rounded-xl gradient-gold flex items-center justify-center">
                <Icon className="text-navy" size={22} />
              </div>
              <h3 className="font-display text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Branches */}
      <section className="py-20 bg-secondary/30">
        <div className="container-pro">
          <SectionHeading eyebrow="Our Institutions" title="Choose Your Branch" subtitle="Seven centres of excellence, each designed for a distinct career path." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {branches.map((b, i) => (
              <BranchCard key={b.id} branch={b} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/branches" className="inline-flex gradient-gold text-navy font-semibold px-8 py-3 rounded-full hover:scale-105 transition-transform">
              View All Branches
            </Link>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="container-pro py-20">
        <SectionHeading eyebrow="Programs" title="Featured Courses" subtitle="Industry-aligned programs with job-ready curriculum." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 6).map((c, i) => (
            <CourseCard key={c.name} course={c} index={i} />
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
