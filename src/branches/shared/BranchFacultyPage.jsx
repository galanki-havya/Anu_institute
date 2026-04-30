import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, Mail } from "lucide-react";
import { SectionHeading } from "../../components/SectionHeading";
import { CTASection } from "../../components/CTASection";

const FACULTY_TEMPLATES = [
  { title: "Principal", exp: "20+ years" },
  { title: "HOD", exp: "15+ years" },
  { title: "Senior Lecturer", exp: "10+ years" },
  { title: "Lecturer", exp: "8+ years" },
  { title: "Lab Instructor", exp: "5+ years" },
  { title: "Clinical Trainer", exp: "12+ years" },
];

export default function BranchFacultyPage({ branch, theme = {} }) {
  const { branchSlug } = useParams();
  const { primary = "#001B3D", accent = "#D4AF37" } = theme;

  return (
    <>
      <section className="py-20 text-white relative overflow-hidden" style={{ background: primary }}>
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="container-pro relative z-10">
          <Link to={`/${branchSlug}`} className="text-sm opacity-60 hover:opacity-100 mb-6 inline-block">← Back to {branch.short}</Link>
          <SectionHeading eyebrow="Our Team" title="Faculty & Staff" align="left" />
          <p className="mt-4 text-white/70 max-w-xl text-lg">
            Experienced practitioners and educators dedicated to your success.
          </p>
        </div>
      </section>

      <section className="container-pro py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACULTY_TEMPLATES.map(({ title, exp }, i) => (
            <motion.div key={title + i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-all">
              <div className="mx-auto mb-4 w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: `${accent}20` }}>
                <GraduationCap size={30} style={{ color: accent }} />
              </div>
              <h3 className="font-display text-lg font-bold" style={{ color: primary }}>
                {branch.short} {title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{exp} experience</p>
              <p className="text-xs text-muted-foreground mt-1">{branch.name}</p>
              <button className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium hover:opacity-70 transition-opacity"
                style={{ color: accent }}>
                <Mail size={13} /> Contact
              </button>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-8">
          Contact us for the complete faculty directory:{" "}
          <a href="tel:8919273458" className="font-medium" style={{ color: primary }}>8919273458</a>
        </p>
      </section>

      <CTASection />
    </>
  );
}
