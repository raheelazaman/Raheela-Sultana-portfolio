import { motion } from "framer-motion";
import AnimatedCounter from "../components/common/AnimatedCounter";
import { achievements } from "../data/achievements";
import { fadeUp, viewportOnce } from "../animations/variants";

export default function Achievements() {
  return (
    <section className="relative py-20 border-y border-white/10 bg-surface/40">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {achievements.map((item, i) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="text-center"
            >
              <p className="font-display text-4xl md:text-5xl gradient-text">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </p>
              <p className="text-sm text-ink-faint mt-2">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
