import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const ChairmanMessage = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-[#0A2A43] to-[#1a3a5c] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-[#C9A227] rounded-full" />
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-[#C9A227] rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-16 h-16 border border-[#C9A227] rounded-full" />
      </div>

      <div className="container-pro relative z-10">
        <div className="max-w-4xl mx-auto text-center">

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h4 className="text-[#C9A227] font-bold tracking-[0.2em] uppercase mb-4 text-sm">
              Chairman's Message
            </h4>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              A Vision for Tomorrow's Leaders
            </h2>
          </motion.div>

          {/* Quote Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mb-12"
          >
            <Quote className="w-16 h-16 text-[#C9A227] mx-auto mb-8 opacity-50" />

            <blockquote className="text-xl md:text-2xl font-light leading-relaxed mb-8 italic">
              "Education is not merely about acquiring knowledge; it's about transforming lives.
              At ANU Educational Institutions, we believe in nurturing not just students,
              but future leaders who will shape India's tomorrow. Our commitment goes beyond
              classrooms – we build character, instill discipline, and foster innovation."
            </blockquote>

            <div className="w-24 h-1 bg-[#C9A227] mx-auto rounded-full" />
          </motion.div>

          {/* Chairman Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <h3 className="text-2xl font-display font-bold text-[#C9A227] mb-2">
              Dr. G. Murali Mohan Yadav
            </h3>
            <p className="text-white/80 font-medium mb-8">
              Chairman, ANU Educational Institutions
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {[
                { number: "20+", label: "Years of Service" },
                { number: "15K+", label: "Students Placed" },
                { number: "7", label: "Specialized Branches" },
                { number: "100%", label: "Success Rate" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-[#C9A227] mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-white/70 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ChairmanMessage;