import { BarChart3, Database, LineChart, Presentation } from "lucide-react";
import { motion } from "framer-motion";

const skills = [
  {
    icon: BarChart3,
    title: "Data Visualization",
    desc: "Creating interactive dashboards and visual reports to support data-driven decision-making.",
  },
  {
    icon: Database,
    title: "SQL & Database",
    desc: "Writing SQL queries to extract, clean, and analyze data from various sources.",
  },
  {
    icon: LineChart,
    title: "Data Analysis",
    desc: "Analyzing data patterns and trends to generate actionable insights for business decision-making.",
  },
  {
    icon: Presentation,
    title: "App Prototyping",
    desc: "Building functional prototypes and applications to transform concepts into interactive solutions.",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Expertise() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="px-6 md:px-16 py-24 bg-white"
    >
      <p className="text-sm font-medium text-black/60 mb-4">(Our Features)</p>

      <div className="flex flex-col md:flex-row justify-between gap-8 mb-16">
        <h2 className="text-3xl md:text-5xl font-black leading-tight max-w-md">
          Areas of Expertise
        </h2>
        <p className="text-sm md:text-base text-black/70 max-w-sm md:text-right">
          Leveraging my background in data, I turn complex raw data into clear,
          actionable insights that drive value for teams and businesses.
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {skills.map(({ icon: Icon, title, desc }) => (
          <motion.div
            key={title}
            variants={item}
            className="bg-gray-100 rounded-2xl p-6 flex flex-col gap-4 hover:bg-yellow-100 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center">
              <Icon size={20} className="text-black" />
            </div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-sm text-black/70">{desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}