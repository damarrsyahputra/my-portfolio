import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const experiences = [
  {
    role: "Bangkit Academy — Machine Learning Cohort",
    meta: "Independent Study Program • Sep–Dec 2024",
    highlights: [
      "Built and trained Machine Learning & Deep Learning models using Python and TensorFlow",
      "Performed data analysis to generate insights and deployed ML models into a web-based platform",
      "Collaborated cross-functionally (mobile & cloud teams) on CashBox, an ML-powered finance recommendation app",
    ],
  },
  {
    role: "Diskominfo Kota Semarang — IT Internship",
    meta: "Internship • May–Jun 2025",
    highlights: [
      "Audited operational status of elementary school websites across Semarang",
      "Redesigned website UI/UX to be more modern and informative",
      "Rebuilt school websites end-to-end using the Laravel framework",
    ],
  },
  {
    role: "Student Senate, Faculty of Industrial Technology — UNISSULA",
    meta: "Committee Chair • Mar 2024–Dec 2025",
    highlights: [
      "Led and coordinated a legislative committee, overseeing policy drafting and finalization",
      "Conducted research and evaluation on institutional regulations",
      "Chaired general assembly sessions for the Faculty's student body",
    ],
  },
];

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="px-6 md:px-16 py-24 bg-white"
    >
      <p className="text-sm font-medium text-black/60 mb-4">(My Journey)</p>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Kiri: judul */}
        <div className="md:w-1/3">
          <h2 className="text-3xl md:text-5xl font-black leading-tight mb-4">
            A Look Into My Experience
          </h2>
          <p className="text-sm text-black/60">
            A quick look at the experiences and roles that have shaped my
            journey in data and technology.
          </p>
        </div>

        {/* Kanan: accordion */}
        <div className="md:w-2/3 flex flex-col gap-3">
          {experiences.map((exp, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={exp.role}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-black/10"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                >
                  <div>
                    <p className="font-bold text-sm md:text-base">
                      {exp.role}
                    </p>
                    <p
                      className={`text-xs md:text-sm mt-1 ${
                        isOpen ? "text-white/60" : "text-black/50"
                      }`}
                    >
                      {exp.meta}
                    </p>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="px-6 flex flex-col gap-2 overflow-hidden"
                    >
                      {exp.highlights.map((point, i) => (
                        <li
                          key={i}
                          className="text-sm text-white/70 flex gap-2 pb-2 last:pb-5"
                        >
                          <span className="text-yellow-400 shrink-0">•</span>
                          {point}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}