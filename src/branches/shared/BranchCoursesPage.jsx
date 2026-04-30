import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Award, ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "../../components/SectionHeading";
import { CTASection } from "../../components/CTASection";

// Richer course data built from branch.courses array
function buildCourseCards(courses) {
  // Handle different data types: array, string, or undefined
  const courseList = Array.isArray(courses) ? courses :
                    (typeof courses === 'string' ? [courses] : []);

  const durationMap = { default: "1 Year", "B.Tech": "4 Years", "B.Sc": "3 Years", "GNM": "3.5 Years", "B.Com": "3 Years", "BBA": "3 Years" };
  return courseList.map((name, i) => {
    const dur = Object.entries(durationMap).find(([k]) => name.includes(k))?.[1] || durationMap.default;
    return { name, duration: dur, index: i };
  });
}

export default function BranchCoursesPage({ branch, theme = {} }) {
  const { branchSlug } = useParams();
  const { primary = "#001B3D", accent = "#D4AF37" } = theme;
  const courseCards = buildCourseCards(branch.courses);

  return (
    <>
      {/* HERO BANNER */}
      <section className="py-20 text-white relative overflow-hidden" style={{ background: primary }}>
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="container-pro relative z-10">
          <Link to={`/${branchSlug}`} className="text-sm opacity-60 hover:opacity-100 transition-opacity mb-6 inline-block">
            ← Back to {branch.short}
          </Link>
          <SectionHeading eyebrow="Programs" title="Courses Offered" align="left" />
          <p className="mt-4 text-white/70 max-w-xl text-lg">
            Industry-aligned programs at {branch.name} designed for immediate employability.
          </p>
        </div>
      </section>

      {/* COURSE GRID */}
      <section className="container-pro py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courseCards.map(({ name, duration, index: i }) => (
            <motion.div key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm mb-4"
                style={{ background: accent, color: primary }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-xl font-bold" style={{ color: primary }}>{name}</h3>
              <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock size={14} />
                <span>{duration}</span>
              </div>
              <ul className="mt-4 space-y-2">
                {["Practical training", "Industry exposure", "Placement support"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check size={13} style={{ color: accent }} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/admissions"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 font-semibold py-2.5 rounded-xl text-sm transition-all"
                style={{ background: `${primary}10`, color: primary }}>
                Apply <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection title={`Enroll in ${branch.short}`} subtitle="Take the first step towards your career. Apply today." />
    </>
  );
}
