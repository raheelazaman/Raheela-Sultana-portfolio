import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiFolder } from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import { projects } from "../data/projects";
import { fadeUp, viewportOnce } from "../animations/variants";

function ProjectCard({ project, index }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="group relative rounded-2xl overflow-hidden card-surface"
    >
      <div className="relative aspect-video bg-gradient-to-br from-amethyst-dim/60 via-surface to-void flex items-center justify-center overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <FiFolder className="text-amethyst-bright/40" size={56} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center gap-3 pb-6">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            className="w-11 h-11 rounded-full glass flex items-center justify-center text-ink hover:text-amethyst-bright hover:scale-110 transition-all"
          >
            <FiGithub size={17} />
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View live demo"
            className="w-11 h-11 rounded-full glass flex items-center justify-center text-ink hover:text-amethyst-bright hover:scale-110 transition-all"
          >
            <FiExternalLink size={17} />
          </a>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-display text-lg group-hover:text-amethyst-bright transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-ink-faint mt-2 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 text-ink-muted border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative bg-surface/40">
      <div className="container-custom">
        <SectionHeading
          eyebrow="05 — Projects"
          title="Selected work & experiments."
          description="A mix of full-stack builds and frontend explorations. Live links and source are placeholders — swap them in src/data/projects.js."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-7 mt-14">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
