import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Wifi, ShieldCheck, BookOpen } from "lucide-react";
import { SectionHeading } from "../../components/SectionHeading";
import { CTASection } from "../../components/CTASection";

const COMMON_FACILITIES = [
  { icon: Wifi, label: "Wi-Fi Campus" },
  { icon: ShieldCheck, label: "CCTV Security" },
  { icon: BookOpen, label: "Digital Library" },
];

export default function BranchFacilitiesPage({ branch, theme = {} }) {
  const { branchSlug } = useParams();
  const { primary = "#001B3D", accent = "#D4AF37" } = theme;

  return (
    <>
      <section className="py-20 text-white relative overflow-hidden" style={{ background: primary }}>
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="container-pro relative z-10">
          <Link to={`/${branchSlug}`} className="text-sm opacity-60 hover:opacity-100 mb-6 inline-block">← Back to {branch.short}</Link>
          <SectionHeading eyebrow="Infrastructure" title="Our Facilities" align="left" />
          <p className="mt-4 text-white/70 max-w-xl">State-of-the-art infrastructure built for practical excellence.</p>
        </div>
      </section>

      <section className="container-pro py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(() => {
            const facilities = Array.isArray(branch.facilities) ? branch.facilities :
                              (typeof branch.facilities === 'string' ? [branch.facilities] : []);
            return facilities.map((f, i) => (
              <motion.div key={f} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${accent}20` }}>
                  <Check size={18} style={{ color: accent }} />
                </div>
                <h3 className="font-display text-lg font-bold" style={{ color: primary }}>{f}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  World-class {f.toLowerCase()} available to all enrolled students.
                </p>
              </motion.div>
            ));
          })()}
          {COMMON_FACILITIES.map(({ icon: Icon, label }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: (Array.isArray(branch.facilities) ? branch.facilities.length : 1 + i) * 0.06 }}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${accent}20` }}>
                <Icon size={18} style={{ color: accent }} />
              </div>
              <h3 className="font-display text-lg font-bold" style={{ color: primary }}>{label}</h3>
              <p className="text-sm text-muted-foreground mt-2">Available campus-wide for all students.</p>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
