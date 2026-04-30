import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function BranchCard({ branch, index = 0 }) {
  const branchPath = `/${branch.id}`;

  // Determine tag and course count based on branch
  const getTagAndCourses = () => {
    const tagMap = {
      defence: "DEFENCE",
      mlt: "MEDICAL",
      paramedical: "PARAMEDICAL",
      junior: "JUNIOR COLLEGE",
      iitneet: "COACHING",
      nursing: "NURSING",
      engineering: "ENGINEERING",
      degree: "DEGREE",
      medical: "MEDICAL"
    };

    const coursesArray = branch.courses || [];
    const courseCount = Array.isArray(coursesArray) ? coursesArray.length : 0;

    return {
      tag: tagMap[branch.id] || "BRANCH",
      courses: courseCount > 0 ? `${courseCount}+ Courses` : "Multiple Programs"
    };
  };

  const { tag, courses } = getTagAndCourses();

  // Get shortened title from branch.short or truncate branch.name
  const displayTitle = branch.short || branch.name.split("/")[0].trim() || branch.name;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      whileHover={{ y: -12, transition: { duration: 0.3 } }}
      className="h-full"
    >
      <Link
        to={branchPath}
        className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full block"
      >
        {/* Image */}
        <img
          src={branch.image}
          alt={branch.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Gradient Overlay - Bottom to Top */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          {/* Tag */}
          <span className="inline-block text-[10px] uppercase tracking-wider font-semibold bg-white/20 px-3 py-1 rounded-full mb-2 drop-shadow-md">
            {tag}
          </span>

          {/* Title */}
          <h3 className="text-xl font-semibold leading-tight line-clamp-2 drop-shadow-md group-hover:text-amber-300 transition-colors duration-300">
            {displayTitle}
          </h3>

          {/* Subtitle */}
          <p className="text-sm text-gray-300 mt-1 line-clamp-1 drop-shadow-md">
            {branch.admissions ||
              branch.course ||
              branch.focus ||
              branch.recognition}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between mt-3">
            <span className="text-amber-400 text-sm font-medium drop-shadow-md">
              {courses}
            </span>

            <button
              className="bg-white/90 text-black p-2 rounded-full group-hover:scale-110 transition-transform duration-300 active:scale-95"
              aria-label="Explore branch"
            >
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
