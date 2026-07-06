import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

/**
 * Counts up from 0 to `value` when scrolled into view.
 */
export default function AnimatedCounter({ value, suffix = "", duration = 1.6 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration, bounce: 0 });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  const spanRef = useRef(null);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (spanRef.current) {
        spanRef.current.textContent = Math.floor(latest).toString();
      }
    });
  }, [springValue]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      <span ref={spanRef}>0</span>
      {suffix}
    </motion.span>
  );
}
