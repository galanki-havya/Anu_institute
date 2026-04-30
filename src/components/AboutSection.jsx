import { motion } from "framer-motion";
import heroCollage from "@/assets/hero-collage.jpg";

const AboutSection = () => {
  return (
    <section className="py-24 bg-[#F5F7FA] overflow-hidden">
      <div className="container-pro">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Image Side - High Production Look */}
          <motion.div
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Decorative Gold Frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#C9A227] z-0" />

            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroCollage}
                alt="ANU Campus"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
              {/* Subtle Navy Accent Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2A43]/60 to-transparent" />
            </div>

            {/* Experience Badge */}
            <motion.div
              className="absolute -bottom-8 -right-8 bg-white p-8 rounded-xl shadow-xl border-b-4 border-[#D32F2F] hidden md:block"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              <p className="text-[#0A2A43] font-bold text-4xl">20+</p>
              <p className="text-[#1A1A1A] text-sm uppercase tracking-widest font-semibold">Years of Excellence</p>
            </motion.div>
          </motion.div>

          {/* Text Side - Premium Typography */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h4 className="text-[#D32F2F] font-bold tracking-[0.2em] uppercase mb-4 text-sm">
              About ANU Group
            </h4>
            <h2 className="text-[#0A2A43] text-4xl md:text-5xl font-display leading-tight mb-6">
              Shaping Careers with <span className="text-[#C9A227]">Precision & Passion</span>
            </h2>
            <p className="text-[#1A1A1A]/80 text-lg leading-relaxed mb-8">
              Since 2004, ANU Educational Institutions has been a beacon of academic
              excellence in Tirupati. We don't just provide degrees; we engineer
              futures through 7 specialized branches designed for the modern world.
            </p>

            {/* Premium Bullet Points */}
            <ul className="space-y-4 mb-10">
              {[
                "Government Recognized Excellence",
                "100% Job Oriented Curriculum",
                "Advanced Digital Infrastructure"
              ].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-3 text-[#0A2A43] font-semibold"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="w-6 h-6 bg-[#C9A227]/20 rounded-full flex items-center justify-center text-[#C9A227]">
                    ✓
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#0A2A43] text-white px-10 py-4 rounded-full font-bold shadow-lg flex items-center gap-3 hover:bg-[#0A2A43]/90 transition-all"
            >
              Discover Our History
              <span className="text-[#C9A227] text-xl">→</span>
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;