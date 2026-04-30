import { motion } from "framer-motion";
import { Target, Eye, Heart, CheckCircle2, Quote } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { SectionHeading } from "@/components/SectionHeading";
import { WaveDivider } from "@/components/WaveDivider";

function AboutPage() {
  const pillars = [
    {
      icon: Target,
      title: "Our Mission",
      color: "bg-blue-600",
      text:
        "To democratize high-quality vocational education and ensure every student graduates with a clear path to employment.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      color: "bg-gold",
      text:
        "Setting the gold standard for paramedical and defence training in India through innovation and discipline.",
    },
    {
      icon: Heart,
      title: "Our Values",
      color: "bg-red-600",
      text:
        "Integrity in teaching, compassion in healthcare, and absolute dedication to national service.",
    },
  ];

  const easing = [0.16, 1, 0.3, 1];

  return (
    <div className="bg-white selection:bg-gold/30 antialiased overflow-hidden">
      {/* ================= HERO ================= */}
      <section className="relative py-24 md:py-32 gradient-navy text-white overflow-hidden">
        {/* Animated Glow */}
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

        <div className="container-pro relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easing }}
            className="max-w-2xl"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight"
            >
              Education that <br />
              <span className="text-gradient-gold">Transforms Lives.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-white/70 leading-relaxed"
            >
              Since 2004, ANU Educational Institutions has been a beacon of
              excellence.
            </motion.p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 w-full translate-y-[1px]">
          <WaveDivider fill="var(--background)" />
        </div>
      </section>

      {/* ================= VISION ================= */}
      <section className="py-24 container-pro">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.div whileHover={{ scale: 1.02 }}>
              <Quote className="w-10 h-10 text-gold/30 mb-4" />
            </motion.div>

            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#002147] mb-6">
              "Building not just careers, but{" "}
              <span className="text-gold">character</span>."
            </h2>

            <div className="h-[2px] w-16 bg-gold mb-8" />

            <p className="text-gray-600 mb-4">
              At ANU, we believe education transforms lives.
            </p>

            <p className="text-[#002147] font-semibold border-l-4 border-gold pl-6">
              100% Practical Exposure.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="p-10 rounded-2xl bg-[#002147] text-white shadow-2xl relative overflow-hidden">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 right-0 w-40 h-40 bg-gold/5 rounded-full"
              />

              <div className="relative z-10 space-y-8">
                {[
                  { label: "Years Excellence", value: "20+" },
                  { label: "Success Stories", value: "10k+" },
                  { label: "Institutions", value: "07" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="text-4xl font-bold text-gold">
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/50 uppercase tracking-widest">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= PILLARS ================= */}
      <section className="py-24 bg-slate-50">
        <div className="container-pro">
          <SectionHeading
            title="Our Foundational Pillars"
            subtitle="The values that drive our commitment to student success."
          />

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="p-8 rounded-xl bg-white border shadow-sm hover:shadow-2xl transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 8 }}
                  className={`w-14 h-14 ${p.color} rounded-lg flex items-center justify-center mb-6 text-white`}
                >
                  <p.icon size={24} />
                </motion.div>

                <h3 className="text-xl font-bold text-[#002147] mb-3">
                  {p.title}
                </h3>

                <p className="text-gray-500">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EDGE ================= */}
      <section className="py-24 container-pro">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-[#002147] rounded-2xl p-10 text-white"
        >
          <h2 className="text-3xl font-bold mb-8">
            Why students choose <span className="text-gold">ANU?</span>
          </h2>

          <div className="grid gap-5">
            {[
              "Industry Verified Curriculum",
              "Advanced Laboratory Facilities",
              "100% Placement Assistance",
            ].map((text, i) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ x: 6 }}
                className="flex items-center gap-3"
              >
                <CheckCircle2 className="text-gold" />
                <span>{text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ================= CTA ================= */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pb-20"
      >
        <CTASection
          title="Begin Your Journey"
          subtitle="Admissions are open for 2026."
        />
      </motion.div>
    </div>
  );
}

export default AboutPage;
