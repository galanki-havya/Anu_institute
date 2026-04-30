import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowRight, Users, Trophy, BookOpen, FlaskConical } from "lucide-react";
import { SectionHeading } from "../../components/SectionHeading";
import { CTASection } from "../../components/CTASection";
import { WaveDivider } from "../../components/WaveDivider";

export default function BranchHomePage({ branch, theme = {} }) {
  const { branchSlug } = useParams();
  const { primary = "#001B3D", accent = "#D4AF37" } = theme;

  // Handle different data structures - some branches have arrays, others have strings
  const getCoursesCount = () => {
    if (Array.isArray(branch.courses)) return branch.courses.length;
    if (branch.course) return 1; // Single course
    return 0;
  };

  const getFacilitiesCount = () => {
    if (Array.isArray(branch.facilities)) return branch.facilities.length;
    if (branch.facilities) return 1; // Single facility description
    return 0;
  };

  const stats = [
    { icon: Trophy, value: "100%", label: "Placement" },
    { icon: Users, value: "500+", label: "Alumni" },
    { icon: BookOpen, value: `${getCoursesCount()}+`, label: "Programs" },
    { icon: FlaskConical, value: `${getFacilitiesCount()}+`, label: "Facilities" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[80vh] flex items-end overflow-hidden">
        {/* Background Image with Fallback */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: branch.image
              ? `url(${branch.image})`
              : `linear-gradient(135deg, ${primary} 0%, ${primary}dd 100%)`
          }}
          onError={(e) => {
            // Fallback to gradient if image fails to load
            e.currentTarget.style.backgroundImage = `linear-gradient(135deg, ${primary} 0%, ${primary}dd 100%)`;
          }}
        />

        {/* Premium overlay effects */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

        {/* Animated texture overlay */}
        <motion.div
          animate={{
            opacity: [0.1, 0.2, 0.1],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, ${accent}40 0%, transparent 50%), radial-gradient(circle at 80% 20%, ${accent}30 0%, transparent 50%)`
          }}
        />

        <div className="container-pro relative z-10 pb-16 md:pb-24 text-white">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-block text-xs uppercase tracking-[0.3em] font-semibold mb-4 px-4 py-1.5 rounded-full border"
            style={{ color: accent, borderColor: `${accent}40`, background: `${accent}15` }}>
            {branch.short || branch.name}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl md:text-7xl font-bold max-w-4xl leading-tight">
            {branch.name}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="mt-4 text-white/75 text-lg max-w-xl">
            {branch.admissions || branch.course || branch.focus || "Premium education and training programs designed for student success."}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
            className="mt-8 flex flex-wrap gap-4">
            <Link to={`/${branchSlug}/courses`}
              className="inline-flex items-center gap-2 font-semibold px-7 py-3 rounded-full text-sm hover:scale-105 transition-transform"
              style={{ background: accent, color: primary }}>
              Explore Courses <ArrowRight size={16} />
            </Link>
            <Link to="/admissions"
              className="inline-flex items-center gap-2 font-semibold px-7 py-3 rounded-full text-sm border border-white/30 text-white hover:bg-white/10 transition">
              Apply Now
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full translate-y-[1px]">
          <WaveDivider fill="var(--background)" />
        </div>
      </section>

      {/* STATS */}
      <section className="container-pro -mt-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-2xl p-5 text-center shadow-sm">
              <div className="mx-auto mb-2 w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${accent}20` }}>
                <Icon size={18} style={{ color: accent }} />
              </div>
              <div className="font-display text-2xl font-bold" style={{ color: primary }}>{value}</div>
              <div className="text-xs text-muted-foreground mt-0.5 uppercase tracking-widest">{label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="container-pro mt-20 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeading eyebrow="Overview" title={`About ${branch.short || branch.name}`} align="left" />
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            {branch.admissions || branch.course || branch.focus || branch.recognition || "Premium education and training programs designed for student success."}
          </p>
          <ul className="mt-8 space-y-3">
            {/* Handle highlights - could be string or array */}
            {(() => {
              const highlights = Array.isArray(branch.highlights) ? branch.highlights : 
                                (branch.highlights ? [branch.highlights] : 
                                branch.careers ? branch.careers : []);
              return highlights.map((h, index) => (
                <li key={`highlight-${index}`} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: `${accent}25` }}>
                    <Check size={13} style={{ color: accent }} />
                  </span>
                  <span className="font-medium text-sm" style={{ color: primary }}>{h}</span>
                </li>
              ));
            })()}
          </ul>
          <Link to={`/${branchSlug}/courses`}
            className="mt-8 inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full text-sm hover:scale-105 transition-transform"
            style={{ background: primary, color: "white" }}>
            See All Courses <ArrowRight size={15} />
          </Link>
        </div>
        <div className="relative group overflow-hidden rounded-3xl shadow-xl">
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            src={branch.image}
            alt={branch.name}
            className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              // Fallback to gradient if image fails to load
              e.currentTarget.style.display = 'none';
              const fallback = e.currentTarget.parentElement.querySelector('.fallback');
              if (fallback) fallback.style.display = 'flex';
            }}
          />

          {/* Fallback for when image fails */}
          <div className="fallback w-full h-[420px] bg-gradient-to-br flex items-center justify-center text-white text-6xl font-bold"
               style={{ background: `linear-gradient(135deg, ${primary} 0%, ${primary}dd 100%)`, display: 'none' }}>
            {branch.short || branch.name.charAt(0)}
          </div>

          {/* Overlay effect */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
        </div>
      </section>

      {/* COURSES PREVIEW */}
      <section className="py-20 mt-16" style={{ background: `${primary}08` }}>
        <div className="container-pro">
          <SectionHeading eyebrow="Programs" title="Courses Offered" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(() => {
              const courses = Array.isArray(branch.courses) ? branch.courses : 
                             (branch.course ? [branch.course] : []);
              return courses.map((c, i) => (
                <motion.div key={`course-${i}`} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ background: accent, color: primary }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium text-sm" style={{ color: primary }}>{c}</span>
                </motion.div>
              ));
            })()}
          </div>
          <div className="mt-8 text-center">
            <Link to={`/${branchSlug}/courses`}
              className="inline-flex items-center gap-2 font-semibold px-7 py-3 rounded-full text-sm border-2 hover:scale-105 transition-transform"
              style={{ borderColor: primary, color: primary }}>
              Full Course Details <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="container-pro py-20">
        <SectionHeading eyebrow="Infrastructure" title="Our Facilities" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(() => {
            const facilities = Array.isArray(branch.facilities) ? branch.facilities : 
                              (branch.facilities ? [branch.facilities] : []);
            return facilities.map((f, i) => (
              <motion.div key={`facility-${i}`} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
                <Check size={16} style={{ color: accent }} />
                <span className="font-medium text-sm" style={{ color: primary }}>{f}</span>
              </motion.div>
            ));
          })()}
        </div>
      </section>

      <CTASection title={`Join ${branch.short} at ANU`} subtitle="Secure your future with a job-ready career. Limited seats available." />
    </>
  );
}
