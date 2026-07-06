import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "../components/common/SectionHeading";
import GlowCard from "../components/common/GlowCard";
import { skillGroups } from "../data/skills";
import { fadeUp, staggerContainer, viewportOnce } from "../animations/variants";

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState(skillGroups[0].id);
  const current = skillGroups.find((g) => g.id === activeGroup);

  return (
    <section id="skills" className="section-padding relative bg-surface/40">
      <div className="container-custom">
        <SectionHeading
          eyebrow="03 — Skills"
          title="Tools I use to bring ideas to life."
          description="A snapshot of the technologies I work with across the stack, from interface to database."
        />

        <div className="flex flex-wrap gap-2 mt-10">
          {skillGroups.map((group) => (
            <button
              key={group.id}
              onClick={() => setActiveGroup(group.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeGroup === group.id
                  ? "bg-gradient-to-r from-amethyst-bright to-amethyst text-void shadow-glow"
                  : "glass text-ink-muted hover:text-ink"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup}
            variants={staggerContainer(0.06)}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mt-10"
          >
            {current.skills.map((skill, i) => (
              <motion.div key={skill.name} variants={fadeUp} custom={i}>
                <GlowCard className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-amethyst-bright text-xl">
                      <skill.icon />
                    </span>
                    <h3 className="font-display text-lg">{skill.name}</h3>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={viewportOnce}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-amethyst-bright to-aurum"
                    />
                  </div>
                  <span className="block text-right text-xs text-ink-faint mt-2 font-mono">
                    {skill.level}%
                  </span>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
