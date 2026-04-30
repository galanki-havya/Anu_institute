import { motion } from "framer-motion";
import { Clock, GraduationCap } from "lucide-react";

export function CourseCard({ course, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={{ y: -6 }}
      className="group relative p-6 rounded-2xl glass-light gold-glow"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
          {course.category}
        </span>

        <span className="w-9 h-9 rounded-full gradient-gold flex items-center justify-center text-navy">
          <GraduationCap size={16} className="icon-spin" />
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold text-navy leading-snug">
        {course.name}
      </h3>

      <p className="mt-1 text-xs text-muted-foreground">
        {course.branch}
      </p>

      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Clock size={13} className="text-gold" />
          {course.duration}
        </span>

        <span>{course.eligibility}</span>
      </div>
    </motion.div>
  );
}
