// Premium multi-branch structure for ANU Educational Institutions
import branchDefence from "../assets/branch-defence.jpg";
import branchDegree from "../assets/branch-degree.jpg";
import branchEngineering from "../assets/branch-engineering.jpg";
import branchJunior from "../assets/branch-junior.jpg";
import branchMedical from "../assets/branch-medical.jpg";
import branchNursing from "../assets/branch-nursing.jpg";
import branchParamedical from "../assets/branch-paramedical.jpg";

export const branches = [
  {
    id: "defence",
    name: "Anu Defence Academy",
    short: "Defence",
    image: branchDefence,
    chairman: "Dr. G. Murali Mohan Yadav",
    courses: [
      "NDA Preparation",
      "CDS Training",
      "AFCAT Coaching",
      "SSB Interview Training",
      "Physical Fitness Training",
      "Defence Medical Exam Prep"
    ],
    admissions: "Open for 2026 (Classes starting 09-06-2026)",
    facilities: "Separate hostel for Boys & Girls",
    address: "Dhanalakshmi Nagar, Near Kalasam Building, Tirupati, A.P.",
    contact: ["7416578397", "7416478395", "0877-2239569"],
  },
  {
    id: "mlt",
    name: "Anu MLT College / Sri Rama Institute of Medical Sciences",
    short: "MLT",
    image: branchMedical,
    course: "B.Sc MLT (Medical Lab Technology)",
    duration: "3 years",
    highlights: "100% Job Oriented Course, 100% Placement Assistance",
    eligibility: "Intermediate Bi.P.C / D.M.L.T / Vocational M.L.T",
    careers: [
      "Medical Lab Technician",
      "Laboratory Manager",
      "Blood Bank Technologist",
      "Research Assistant",
      "Lab Supervisor"
    ],
    address: "Dhanalakshmi Nagar, R.C. Road, MR Palli, Tirupati",
    contact: ["0877-2239569", "7416578397", "9849068755"],
  },
  {
    id: "paramedical",
    name: "Anu Institute of Paramedical Science College",
    short: "Paramedical",
    image: branchParamedical,
    recognition: "Recognized by A.P. Govt & A.P. Paramedical Board",
    courses: [
      "Medical Lab Technician",
      "Anesthesia Technician",
      "Dialysis Technician",
      "ECG Technician",
      "Radiographic Assistant",
      "Cardiology Technician",
      "Cathlab Technician",
      "Medical Imaging Technician"
    ],
    address: "Renigunta Road, Tirupati",
    contact: ["0877-2239569", "9849068755"],
  },
  {
    id: "junior",
    name: "Anu Vocational Junior College",
    short: "Junior College",
    image: branchJunior,
    recognition: "Affiliated to Board of Intermediate, A.P.",
    courses: [
      "BiPC", "MPC", "Dairy Management",
      "Agri Crop Production", "Computer Science"
    ],
    duration: "2 Years",
    address: "Renigunta Road, Tirupati",
    contact: ["0877-2239569", "7416478395"],
  },
  {
    id: "iitneet",
    name: "Dr. SRM Yadav Jr. College",
    short: "IIT-JEE & NEET",
    image: branchDegree,
    focus: "IIT-JEE & NEET Academy",
    coaching: "Long-term coaching for IIT-JEE & NEET",
    courses: ["MPC (JEE)", "BiPC (NEET)"],
    facilities: [
      "Separate campus",
      "Free hostel for eligible students",
      "Labs & projector classrooms"
    ],
    location: "Tirupati",
  },
  {
    id: "nursing",
    name: "Amara College of Nursing",
    short: "Nursing",
    image: branchNursing,
    affiliation: "YSR Health University, Vijayawada",
    course: "B.Sc Nursing",
    facilities: ["Girls Hostel", "Bus Facility", "Smart Classrooms"],
    location: "Tirupati",
  },
  {
    id: "engineering",
    name: "Anu Institute of Engineering & Technology",
    short: "Engineering",
    image: branchEngineering,
    courses: ["CSE", "ECE", "EEE", "Mechanical", "Civil", "AI & ML"],
    highlights: [
      "100% Placement Assistance",
      "Advanced Labs",
      "Industry-ready curriculum"
    ],
    facilities: [
      "Hostels",
      "Wi-Fi Campus",
      "Digital Library",
      "Bus Facility"
    ],
    address: "Dhanalakshmi Nagar, Tirupati",
    contact: ["8919273458", "9700919499"],
  }
];

// Helper functions
export const getBranchById = (id) =>
  branches.find((b) => b.id === id);

// Map old slugs to new IDs for backward compatibility
const SLUG_TO_ID_MAP = {
  "defence-academy": "defence",
  "paramedical-college": "paramedical",
  "engineering-college": "engineering",
  "nursing-college": "nursing",
  "junior-college": "junior",
  "sri-rama-medical": "mlt", // Mapped to MLT
  "degree-college": "mlt", // Mapped to MLT as fallback
};

export const getBranchBySlug = (slug) => {
  const id = SLUG_TO_ID_MAP[slug];
  return id ? branches.find((b) => b.id === id) : null;
};
