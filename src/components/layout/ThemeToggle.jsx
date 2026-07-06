import { motion } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark and light theme"
      className="relative w-14 h-8 rounded-full glass flex items-center px-1 transition-colors"
    >
      <motion.div
        className="w-6 h-6 rounded-full bg-gradient-to-br from-amethyst-bright to-aurum flex items-center justify-center text-void text-xs"
        animate={{ x: isDark ? 0 : 24 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        {isDark ? <FiMoon size={12} /> : <FiSun size={12} />}
      </motion.div>
    </button>
  );
}
