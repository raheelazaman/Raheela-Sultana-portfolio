import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import GlowCard from "../components/common/GlowCard";
import { experience } from "../data/experience";
import { fadeUp, viewportOnce } from "../animations/variants";

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="02 — Experience"
          title="Where I've been building."
          description="A timeline of hands-on training and real-world experience shaping how I build today."
        />

        <div className="relative mt-16 max-w-3xl">
          {/* Vertical timeline line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-amethyst-bright via-amethyst-dim to-transparent" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="relative pl-14"
              >
                <span className="absolute left-0 top-1 w-10 h-10 rounded-full glass flex items-center justify-center text-amethyst-bright shadow-glow">
                  <FiBriefcase size={16} />
                </span>

                <GlowCard className="p-6 md:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="font-display text-xl">{item.company}</h3>
                    <span
                      className={`text-xs font-mono px-3 py-1 rounded-full ${
                        item.type === "Current"
                          ? "bg-amethyst-bright/20 text-amethyst-bright"
                          : "bg-white/10 text-ink-muted"
                      }`}
                    >
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-sm text-amethyst-bright font-medium mb-3">
                    {item.role}
                  </p>
                  <p className="body-text !text-[0.95rem]">{item.description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-sm text-ink-faint flex items-start gap-2"
                      >
                        <span className="w-1 h-1 mt-2 rounded-full bg-aurum shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
