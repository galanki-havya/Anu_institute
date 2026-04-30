import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy, TrendingUp, Building2, Star } from "lucide-react";
import { SectionHeading } from "../../components/SectionHeading";
import { CTASection } from "../../components/CTASection";

const RECRUITERS = ["Apollo Hospitals", "Fortis Healthcare", "KIMS", "Narayana Health", "Manipal Hospitals", "Sun Pharma", "Indian Army", "DRDO", "TCS", "Infosys", "Wipro", "L&T"];

const STATS = [
  { icon: Trophy, value: "100%", label: "Placement Rate" },
  { icon: TrendingUp, value: "2000+", label: "Students Placed" },
  { icon: Building2, value: "50+", label: "Hiring Partners" },
  { icon: Star, value: "4.8/5", label: "Student Rating" },
];

export default function BranchPlacementsPage({ branch, theme = {} }) {
  const { branchSlug } = useParams();
  const { primary = "#001B3D", accent = "#D4AF37" } = theme;

  return (
    <>
      <section className="py-20 text-white relative overflow-hidden" style={{ background: primary }}>
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="container-pro relative z-10">
          <Link to={`/${branchSlug}`} className="text-sm opacity-60 hover:opacity-100 mb-6 inline-block">← Back to {branch.short}</Link>
          <SectionHeading eyebrow="Careers" title="Placements" align="left" />
          <p className="mt-4 text-white/70 max-w-xl">Our dedicated placement cell ensures every student graduates with a job offer.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="container-pro py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ icon: Icon, value, label }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="bg-card border border-border rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${accent}20` }}>
                <Icon size={22} style={{ color: accent }} />
              </div>
              <div className="font-display text-3xl font-bold" style={{ color: primary }}>{value}</div>
              <div className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">{label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recruiters */}
      <section className="py-16" style={{ background: `${primary}06` }}>
        <div className="container-pro">
          <SectionHeading eyebrow="Hiring Partners" title="Our Recruiters" />
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {RECRUITERS.map((name, i) => (
              <motion.div key={name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="bg-card border border-border rounded-xl px-4 py-3 text-center font-medium text-sm"
                style={{ color: primary }}>
                {name}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Your Career Starts Here" subtitle={`Join ${branch.short} and step into a confirmed career with our 100% placement guarantee.`} />
    </>
  );
}
