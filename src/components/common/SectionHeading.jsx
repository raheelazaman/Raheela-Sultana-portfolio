import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../../animations/variants";

/**
 * Consistent heading block used at the top of every section.
 * Props:
 *  - eyebrow: small label above the title (e.g. "02 — Experience")
 *  - title: main heading text
 *  - description: optional supporting paragraph
 *  - align: "left" | "center"
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="heading-eyebrow mb-4"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        custom={1}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="heading-lg"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="body-text mt-5"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
