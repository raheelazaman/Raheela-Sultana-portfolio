import { motion } from "framer-motion";
import { FiCode, FiLayers, FiTarget } from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import GlowCard from "../components/common/GlowCard";
import { fadeUp, slideInLeft, viewportOnce } from "../animations/variants";
import myImage from "../asset/images/Raheela-dev.png";

const pillars = [
  {
    icon: FiCode,
    title: "Full-Stack Craft",
    text: "Comfortable across MongoDB, Express, React, and Node — building features end to end.",
  },
  {
    icon: FiLayers,
    title: "Scalable Thinking",
    text: "Structuring code and components so projects stay maintainable as they grow.",
  },
  {
    icon: FiTarget,
    title: "Detail-Driven",
    text: "Focused on responsive, accessible, and polished user experiences.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <div className="grid lg:grid-cols-[0.9fr,1.1fr] gap-16 items-start">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative"
          >
            <div className="relative w-80 h-80 mx-auto lg:mx-0">
  <motion.div
    animate={{
      y: [0, -10, 0],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="relative w-[380px] h-[380px] mx-auto lg:mx-0 mt-10"
  >
    <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-amethyst-dim via-surface to-void">
      <div className="absolute inset-0 rounded-full bg-purple-600/20 blur-3xl animate-pulse"></div>
      <img
        src={myImage}
        alt="Raheela Sultana"
        className="w-full h-full object-cover"
      />
    </div>
  </motion.div>
              <div className="absolute -bottom-6 -right-6 glass rounded-2xl px-5 py-4 shadow-glow">
                <p className="font-display text-2xl gradient-text">2+</p>
                <p className="text-xs text-ink-muted mt-1">Internships</p>
                <p className="font-display text-2xl gradient-text">8+</p>
                <p className="text-xs text-ink-muted mt-1">Projects</p>
                <p className="font-display text-2xl gradient-text">MERN</p>
                <p className="text-xs text-ink-muted mt-1">STACK</p>
              </div>
            </div>
          </motion.div>

          <div>
            <SectionHeading
              eyebrow="01 — About Me"
              title="Turning ideas into scalable web experiences."
            />

            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="space-y-4 mt-6"
            >
              <p className="body-text">
                I&apos;m a passionate <span className="text-ink font-medium">MERN Stack Developer</span> who
                enjoys building applications that are as functional as they
                are enjoyable to use. I completed a 3-month internship at{" "}
                <span className="text-ink font-medium">Adan Institute of Technology, Islamabad</span>,
                where I gained hands-on experience with real-world projects,
                and I&apos;m currently working as an{" "}
                <span className="text-ink font-medium">Intern at SafeX Solution</span>,
                applying and expanding those skills on live products.
              </p>
              <p className="body-text">
                Alongside the MERN stack, I&apos;m actively exploring additional
                modern technologies and continuously refining my development
                skills. I care deeply about building scalable, responsive,
                and user-friendly applications — and I&apos;m equally passionate
                about frontend development, backend development, UI/UX, and
                emerging tech.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-4 mt-10">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  variants={fadeUp}
                  custom={i + 2}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  <GlowCard className="p-5 h-full">
                    <p.icon className="text-amethyst-bright mb-3" size={22} />
                    <h3 className="font-display text-base mb-1">{p.title}</h3>
                    <p className="text-sm text-ink-faint leading-relaxed">
                      {p.text}
                    </p>
                  </GlowCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
