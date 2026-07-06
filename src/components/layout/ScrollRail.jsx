import { motion, useScroll, useSpring } from "framer-motion";

/**
 * SIGNATURE ELEMENT — "The Current"
 * A glowing vertical thread running down the left edge of the viewport,
 * filling as the user scrolls. It's a visual metaphor for electrical
 * current / data flow through the page — tying the purple+gold luxury
 * palette to the developer/engineering subject matter.
 * Hidden on mobile (see .current-rail media query in index.css).
 */
export default function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <div className="current-rail">
      <motion.div
        className="current-rail__fill"
        style={{ scaleY, height: "100%" }}
      />
    </div>
  );
}
