import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { WaveDivider } from "@/components/WaveDivider";
import { branches } from "@/data/branches";

function GalleryPage() {
  const items = [...branches, ...branches].slice(0, 12);
  const easing = [0.16, 1, 0.3, 1];

  return (
    <>
      {/* HERO */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-[#0A2A43] via-[#0A2A43] to-[#061a2b] text-white">

        {/* Glow blobs */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-[#C9A227]/20 blur-[140px] rounded-full" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-red-500/10 blur-[140px] rounded-full" />

        {/* Content */}
        <div className="relative z-10 text-center container-pro">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold"
          >
            <span className="bg-gradient-to-r from-[#C9A227] to-yellow-400 bg-clip-text text-transparent">
              Campus Gallery
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 text-white/70 max-w-2xl mx-auto text-lg"
          >
            Explore the vibrant campus life, labs, and student moments.
          </motion.p>
        </div>

        {/* CURVED BOTTOM */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg viewBox="0 0 1440 120" className="w-full h-[100px]">
            <path
              fill="#F5F7FA"
              d="M0,64L80,74.7C160,85,320,107,480,112C640,117,800,107,960,90.7C1120,75,1280,53,1360,42.7L1440,32V120H0Z"
            />
          </svg>
        </div>
      </section>

      {/* GALLERY */}
      <section className="container-pro py-16">
        <SectionHeading eyebrow="Glimpses" title="Moments from ANU" />

        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {items.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.04, duration: 0.6 }}
              className="mb-6 break-inside-avoid relative overflow-hidden rounded-2xl group cursor-pointer"
              whileHover={{ scale: 1.02, rotate: 1 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Glassmorphism card */}
              <div className="relative backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                <img
                  src={b.image}
                  alt={b.name}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = "/fallback.jpg"; }}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                />

                {/* Premium overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <motion.h3
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-white text-xl font-bold mb-2"
                  >
                    {b.name}
                  </motion.h3>
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-white/80 text-sm"
                  >
                    {b.description || "Discover more about our campus facilities and vibrant community."}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="py-14">
        <CTASection />
      </div>
    </>
  );
}

export default GalleryPage;
