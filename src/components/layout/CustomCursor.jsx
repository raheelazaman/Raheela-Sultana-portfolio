import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * A two-part custom cursor: a small solid dot that tracks instantly,
 * and a larger ring that trails with spring physics. Grows on hoverable
 * elements (links, buttons) for a premium interactive feel.
 * Automatically disabled on touch devices.
 */
export default function CustomCursor() {
  const [isTouch, setIsTouch] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 200, damping: 20, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 200, damping: 20, mass: 0.4 });

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    setIsTouch(!hasFinePointer);
    if (!hasFinePointer) return;

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const handleOver = (e) => {
      if (e.target.closest("a, button, [data-cursor-hover]")) setIsHovering(true);
    };
    const handleOut = (e) => {
      if (e.target.closest("a, button, [data-cursor-hover]")) setIsHovering(false);
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, [x, y]);

  if (isTouch) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-amethyst-bright pointer-events-none z-[100] mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-amethyst-bright/70 pointer-events-none z-[99]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 56 : 32,
          height: isHovering ? 56 : 32,
          opacity: isHovering ? 0.9 : 0.5,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </>
  );
}
