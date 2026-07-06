import { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Wraps any button/link and makes it gently "stick" to the cursor
 * when hovered — a premium micro-interaction used in Awwwards-style sites.
 */
export default function MagneticButton({ children, className = "", as = "button", ...props }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const Component = motion[as] || motion.button;

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.25, y: y * 0.25 });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
