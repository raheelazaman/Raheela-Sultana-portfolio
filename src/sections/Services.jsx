import { motion } from "framer-motion";
import SectionHeading from "../components/common/SectionHeading";
import GlowCard from "../components/common/GlowCard";
import { services } from "../data/services";
import { fadeUp, viewportOnce } from "../animations/variants";

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="06 — Services"
          title="How I can help."
          description="From concept to deployment, here's where I add the most value on a project."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <GlowCard className="p-7 h-full">
                <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-amethyst-bright/20 to-amethyst-dim/30 flex items-center justify-center text-amethyst-bright text-2xl mb-5">
                  <service.icon />
                </span>
                <h3 className="font-display text-lg mb-2">{service.title}</h3>
                <p className="text-sm text-ink-faint leading-relaxed">
                  {service.description}
                </p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
