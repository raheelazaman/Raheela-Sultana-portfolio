import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDown, FiDownload, FiSend } from "react-icons/fi";
import ParticlesBackground from "../components/layout/ParticlesBackground";
import MagneticButton from "../components/common/MagneticButton";
import { PERSONAL } from "../constants";
import { fadeUp, staggerContainer } from "../animations/variants";

function useTypingEffect(words, typingSpeed = 90, pauseTime = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text.length < currentWord.length) {
      timeout = setTimeout(
        () => setText(currentWord.slice(0, text.length + 1)),
        typingSpeed
      );
    } else if (!deleting && text.length === currentWord.length) {
      timeout = setTimeout(() => setDeleting(true), pauseTime);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(
        () => setText(currentWord.slice(0, text.length - 1)),
        typingSpeed / 2
      );
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, pauseTime]);

  return text;
}

export default function Hero() {
  const typedText = useTypingEffect(PERSONAL.taglines);

  const scrollToNext = () => {
    const el = document.getElementById("about");
    if (window.__lenis && el) window.__lenis.scrollTo(el, { offset: -60 });
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-void"
    >
      {/* Ambient gradient glow */}
      <div className="absolute inset-0 bg-grid-glow" />
      <div className="absolute -top-40 -right-40 w-[36rem] h-[36rem] bg-amethyst/25 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 -left-40 w-[28rem] h-[28rem] bg-aurum/10 rounded-full blur-[120px]" />
      <ParticlesBackground density={70} />
      <div className="absolute inset-0 noise-overlay" />

      <div className="container-custom relative z-10 pt-32 pb-20">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-glow" />
            <span className="text-xs font-mono tracking-wide text-ink-muted">
              Available for opportunities
            </span>
          </motion.div>

          <motion.p variants={fadeUp} className="font-serif italic text-2xl tracking-wide mb-6 text-amethyst-bright">
            Hi, my name is
          </motion.p>

          <motion.h1 variants={fadeUp} className="heading-xl">
            <span className="gradient-text">{PERSONAL.name}</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-6 h-10 md:h-12 flex items-center"
          >
            <span className="font-display text-xl md:text-3xl text-ink-muted">
              {typedText}
              <span className="inline-block w-[2px] h-6 md:h-8 bg-amethyst-bright ml-1 align-middle animate-pulse" />
            </span>
          </motion.div>

          <motion.p variants={fadeUp} className="body-text mt-6 max-w-xl">
            I build scalable, responsive, and user-friendly applications with
            the MERN stack — currently interning at{" "}
            <span className="text-ink font-medium">SafeX Solution</span>,
            constantly sharpening my craft across the full stack.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary"
            >
              View Projects
            </MagneticButton>
            <MagneticButton
              as="a"
              href={PERSONAL.resumeUrl}
              download
              className="btn-outline"
            >
              <FiDownload /> Download Resume
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-outline"
            >
              <FiSend /> Contact Me
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={scrollToNext}
        aria-label="Scroll to About section"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 w-11 h-11 rounded-full glass flex items-center justify-center text-amethyst-bright"
      >
        <FiArrowDown />
      </motion.button>
    </section>
  );
}
