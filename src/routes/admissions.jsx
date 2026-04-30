import { motion } from "framer-motion";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { WaveDivider } from "@/components/WaveDivider";
import {
  Calendar,
  FileText,
  IndianRupee,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Fill Enquiry",
    desc: "Submit your details and course interest.",
  },
  {
    icon: Calendar,
    title: "Counselling",
    desc: "Free guidance call with our admissions advisor.",
  },
  {
    icon: ShieldCheck,
    title: "Document Verify",
    desc: "Submit certificates for verification.",
  },
  {
    icon: IndianRupee,
    title: "Pay & Confirm",
    desc: "Pay the fee and confirm your seat.",
  },
];

function AdmissionsPage() {
  const easing = [0.16, 1, 0.3, 1];

  return (
    <>
      {/* ================= HERO ================= */}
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
            Admissions 2025-26
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easing }}
            className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight"
          >
            Admissions{" "}
            <span className="text-gradient-gold drop-shadow-sm">Open</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 text-white/70 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Limited seats. Direct admissions. No entrance hassle for diploma &
            vocational programs.
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 w-full translate-y-[1px]">
          <WaveDivider fill="var(--background)" />
        </div>
      </section>

      {/* ================= STEPS ================= */}
      <section className="container-pro py-16">
        <SectionHeading eyebrow="Process" title="4 Easy Steps to Enroll" />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute -top-4 left-6 w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-navy font-bold shadow-md">
                {i + 1}
              </div>

              <s.icon size={26} className="text-gold mt-6" />

              <h3 className="mt-4 font-display text-lg font-bold text-navy heading-uppercase">
                {s.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FORM SECTION ================= */}
      <section className="container-pro py-14 grid gap-10 lg:grid-cols-2 items-start">
        <div>
          <SectionHeading
            eyebrow="Get Started"
            title="Begin Your Application"
            subtitle="Tell us a bit about yourself and we'll guide you through the rest. Our admissions team responds within 24 hours."
            align="left"
          />

          <ul className="mt-8 space-y-3 text-muted-foreground">
            <li>✓ Direct admissions for diploma & vocational programs</li>
            <li>✓ Scholarship options for meritorious students</li>
            <li>✓ Easy installment plans available</li>
            <li>✓ Hostel accommodation support</li>
          </ul>
        </div>

        <ContactForm />
      </section>

      <div className="h-10" />
    </>
  );
}

export default AdmissionsPage;
