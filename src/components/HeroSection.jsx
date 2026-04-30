import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import hero from "@/assets/hero-collage.jpg";

export function HeroSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100vh] flex items-center overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.img
          src={hero}
          alt="ANU campus collage"
          className="w-full h-full object-cover scale-110"
          initial={{ scale: 1.25 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 12, ease: "easeOut" }}
        />
      </motion.div>

      {/* Overlay Layers - Premium Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-900/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(201,162,39,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-grid" />
      <div className="hero-light" />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gold/40 rounded-full"
            initial={{ opacity: 0 }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: i * 0.8,
            }}
            style={{
              top: `${20 + i * 10}%`,
              left: `${10 + i * 15}%`,
            }}
          />
        ))}
      </div>

      {/* Floating Blobs */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-red-500/10 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity }}
      />

      {/* CONTENT */}
      <motion.div style={{ opacity }} className="container-pro relative z-10 py-24">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            className="inline-flex items-center gap-2 glass text-white px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em]"
          >
            <Sparkles size={14} className="text-gold animate-pulse" />
            Admissions 2025-26 Open
          </motion.span>

          {/* Heading */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0 },
            }}
            className="mt-6 font-display text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.05]"
          >
            ANU{" "}
            <span className="text-gradient-gold">Educational</span>{" "}
            Institutions
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl"
          >
            Shaping Careers with{" "}
            <span className="text-gold font-semibold">100% Job-Oriented</span>{" "}
            Courses across Paramedical, Defence, Engineering, Nursing & more.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/admissions"
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-red-600 hover:to-red-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Apply Now
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>

            <Link
              to="/branches"
              className="inline-flex items-center gap-2 backdrop-blur-md bg-white/10 border border-white/30 hover:border-amber-400 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300"
            >
              Explore Branches
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            className="mt-14 grid grid-cols-3 max-w-xl gap-6"
          >
            {[
              { k: "7", v: "Institutions" },
              { k: "100%", v: "Placement Aid" },
              { k: "20+", v: "Programs" },
            ].map((s) => (
              <motion.div key={s.v} whileHover={{ scale: 1.12 }}>
                <div className="font-display text-3xl md:text-4xl text-gradient-gold font-bold">
                  {s.k}
                </div>
                <div className="text-xs uppercase tracking-widest text-white/70 mt-1">
                  {s.v}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 w-6 h-10 rounded-full border-2 border-gold/60 flex items-start justify-center p-1"
        animate={{ y: [0, 12, 0], opacity: [1, 0.4, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <span className="block w-1 h-2 rounded-full bg-gold" />
      </motion.div>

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
  );
}
