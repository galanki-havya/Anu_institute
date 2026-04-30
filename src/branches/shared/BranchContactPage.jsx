import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { SectionHeading } from "../../components/SectionHeading";
import { ContactForm } from "../../components/ContactForm";
import site from "../../data/site";

export default function BranchContactPage({ branch, theme = {} }) {
  const { branchSlug } = useParams();
  const { primary = "#001B3D", accent = "#D4AF37" } = theme;

  return (
    <>
      <section className="py-20 text-white relative overflow-hidden" style={{ background: primary }}>
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="container-pro relative z-10">
          <Link to={`/${branchSlug}`} className="text-sm opacity-60 hover:opacity-100 mb-6 inline-block">← Back to {branch.short}</Link>
          <SectionHeading eyebrow="Get in Touch" title="Contact Us" align="left" />
          <p className="mt-4 text-white/70 max-w-xl">Have questions about {branch.name}? Our team is here to help.</p>
        </div>
      </section>

      <section className="container-pro py-20 grid lg:grid-cols-2 gap-12">
        <div>
          <h3 className="font-display text-2xl font-bold mb-6" style={{ color: primary }}>Reach Us</h3>
          <ul className="space-y-6">
            {[
              { icon: Phone, label: "Phone", value: site.phones.join(", "), href: `tel:${site.phones[0]}` },
              { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
              { icon: MapPin, label: "Address", value: site.address, href: site.mapsLink },
            ].map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5" style={{ background: `${accent}20` }}>
                  <Icon size={18} style={{ color: accent }} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-0.5">{label}</p>
                  <a href={href} target={label === "Address" ? "_blank" : undefined} rel="noreferrer"
                    className="font-medium hover:opacity-70 transition-opacity" style={{ color: primary }}>
                    {value}
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a href={`https://wa.me/${site.whatsapp}?text=Hello, I am interested in ${branch.name}.`}
              target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full text-white text-sm hover:scale-105 transition-transform"
              style={{ background: "#25D366" }}>
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
