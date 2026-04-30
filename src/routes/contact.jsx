import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { WaveDivider } from "@/components/WaveDivider";
import site from "@/data/site";

function ContactPage() {
  const easing = [0.16, 1, 0.3, 1];

  const contacts = [
    { icon: MapPin, title: "Visit", lines: [site.address] },
    { icon: Phone, title: "Call", lines: site.phones },
    { icon: Mail, title: "Email", lines: [site.email] },
  ];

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
            Get in Touch
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easing }}
            className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight"
          >
            Contact <span className="text-gradient-gold drop-shadow-sm">Us</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 text-white/70 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            We typically respond within a few hours. Walk-ins are always welcome
            at our Tirupati campus.
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 w-full translate-y-[1px]">
          <WaveDivider fill="var(--background)" />
        </div>
      </section>

      {/* ================= CONTACT CARDS ================= */}
      <section className="container-pro py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {contacts.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center text-navy">
                <c.icon size={22} />
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-navy heading-uppercase">
                {c.title}
              </h3>

              <div className="mt-2 text-muted-foreground space-y-1 text-sm">
                {c.lines.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= MAP + FORM ================= */}
      <section className="container-pro py-14 grid gap-10 lg:grid-cols-2 items-start">
        {/* MAP */}
        <div>
          <SectionHeading
            eyebrow="Find us"
            title="Our Location"
            subtitle="Located in the heart of Tirupati, easily accessible by all major routes."
            align="left"
          />

          <div className="mt-8 rounded-2xl overflow-hidden border border-border aspect-[4/3] bg-muted shadow-sm">
            <iframe
              title="ANU location map"
              src={site.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <a
            href={site.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex text-navy font-semibold border-b-2 border-gold pb-1 hover:opacity-80 transition"
          >
            Open in Google Maps →
          </a>
        </div>

        {/* FORM */}
        <ContactForm />
      </section>

      <div className="h-10" />
    </>
  );
}

export default ContactPage;
