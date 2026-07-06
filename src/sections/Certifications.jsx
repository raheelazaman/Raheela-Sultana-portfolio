import navttcLogo from "../asset/certificates/NAVTTC.png";
import jsLogo from "../asset/certificates/javascript.png";
import { motion } from "framer-motion";
import SectionHeading from "../components/common/SectionHeading";
import GlowCard from "../components/common/GlowCard";
import { certifications } from "../data/certifications";
import { fadeUp, viewportOnce } from "../animations/variants";

const getLogo = (id) => {
  switch (id) {
    case "navttc":
      return navttcLogo;
    case "itspecialist-js":
      return jsLogo;
    default:
      return null;
  }
};

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="04 — Certifications"
          title="Credentials that back the craft."
        />

        <div className="grid sm:grid-cols-2 gap-6 mt-12 max-w-4xl">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <GlowCard className="p-7 h-full">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center p-0 ">
  <img
    src={getLogo(cert.id)}
    alt={cert.title}
    className="w-full h-full object-contain"
  />
</div>
                  <span className="text-xs font-mono text-ink-faint">
                    {cert.year}
                  </span>
                </div>
                <h3 className="font-display text-lg mt-5">{cert.title}</h3>
                <p className="text-sm text-amethyst-bright mt-1">{cert.issuer}</p>
                <p className="text-sm text-ink-faint mt-3 leading-relaxed">
                  {cert.description}
                </p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
