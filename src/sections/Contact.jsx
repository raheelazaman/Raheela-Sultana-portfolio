import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiSend, FiCheck } from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import GlowCard from "../components/common/GlowCard";
import MagneticButton from "../components/common/MagneticButton";
import { PERSONAL, SOCIALS } from "../constants";
import { fadeUp, slideInRight, viewportOnce } from "../animations/variants";

const contactInfo = [
  { icon: FiMail, label: "Email", value: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
  { icon: FiPhone, label: "Phone", value: PERSONAL.phone, href: `tel:${PERSONAL.phone}` },
  { icon: FiMapPin, label: "Location", value: PERSONAL.location, href: null },
  { icon: FiLinkedin, label: "LinkedIn", value: "Connect with me", href:"https://linkedin.com/in/raheela-sultana-499a82340" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    // Wire this up to your form backend of choice (Formspree, EmailJS, custom API).
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="07 — Contact"
          title="Let's build something great together."
          description="Have a project in mind, an opportunity to share, or just want to say hi? My inbox is open."
        />

        <div className="grid lg:grid-cols-[0.85fr,1.15fr] gap-8 mt-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-4"
          >
            {contactInfo.map((item) => {
              const Wrapper = item.href ? "a" : "div";
              return (
                <Wrapper
                  key={item.label}
                  href={item.href || undefined}
                  target={item.href?.startsWith("http") ? "_blank" : undefined}
                  rel={item.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-5 rounded-2xl glass hover:shadow-glow transition-all group"
                >
                  <span className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-amethyst-bright group-hover:scale-110 transition-transform">
                    <item.icon size={17} />
                  </span>
                  <div>
                    <p className="text-xs text-ink-faint">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                </Wrapper>
              );
            })}
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <GlowCard className="p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="text-xs text-ink-faint mb-2 block">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-amethyst-bright/60 outline-none transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-xs text-ink-faint mb-2 block">
                      Your Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-amethyst-bright/60 outline-none transition-colors"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="text-xs text-ink-faint mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-amethyst-bright/60 outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <MagneticButton
                  as="button"
                  type="submit"
                  disabled={status !== "idle"}
                  className="btn-primary w-full sm:w-auto disabled:opacity-70"
                >
                  {status === "idle" && (
                    <>
                      <FiSend /> Send Message
                    </>
                  )}
                  {status === "sending" && "Sending..."}
                  {status === "sent" && (
                    <>
                      <FiCheck /> Message Sent
                    </>
                  )}
                </MagneticButton>
              </form>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
