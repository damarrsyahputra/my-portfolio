import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Projects() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      id="projects"
      className="bg-black px-6 md:px-16 py-24"
    >
      <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
        My Best Projects
      </h2>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <p className="text-white/60 text-sm md:text-base max-w-md">
          A closer look at a selection of my completed works, as well as the current developments I am actively working on.
        </p>
        <button className="flex items-center gap-2 bg-white text-black text-sm font-medium px-5 py-2.5 rounded-full hover:bg-yellow-400 transition-colors">
          See More Works <ArrowRight size={16} />
        </button>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project) => (
          <motion.div key={project.title} variants={item}>
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}