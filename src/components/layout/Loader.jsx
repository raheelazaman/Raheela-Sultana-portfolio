import { motion, AnimatePresence } from "framer-motion";

/**
 * Full-screen preloader with the initials "RS" pulsing while the app
 * mounts. Kept brief (~1.1s) so it reads as intentional, not a stall.
 */
export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] bg-void flex flex-col items-center justify-center"
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-display text-5xl gradient-text"
          >
            Raheela Sultana
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="h-[2px] bg-gradient-to-r from-amethyst-bright to-aurum mt-6 rounded-full"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
