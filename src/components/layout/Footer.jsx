import { FiGithub, FiLinkedin, FiTwitter, FiInstagram } from "react-icons/fi";
import { PERSONAL, SOCIALS, NAV_LINKS } from "../../constants";

const socialIcons = [
  { href: SOCIALS.github, icon: FiGithub, label: "GitHub" },
  { href: SOCIALS.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: SOCIALS.instagram, icon: FiInstagram, label: "Instagram" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 mt-10">
      <div className="container-custom py-14">
        <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-6">
          <div className="max-w-xs">
            <p className="font-display text-2xl">
              R<span className="gradient-text">S</span>.
            </p>
            <p className="text-sm text-ink-faint mt-3 leading-relaxed">
              MERN Stack Developer crafting scalable, premium, and thoughtful
              digital experiences.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="heading-eyebrow mb-4">Navigate</p>
              <ul className="space-y-2">
                {NAV_LINKS.slice(0, 4).map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-ink-muted hover:text-amethyst-bright transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="heading-eyebrow mb-4">Connect</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href={`mailto:${PERSONAL.email}`}
                    className="text-sm text-ink-muted hover:text-amethyst-bright transition-colors"
                  >
                    {PERSONAL.email}
                  </a>
                </li>
                <li className="text-sm text-ink-muted">{PERSONAL.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6 mt-14 pt-8 border-t border-white/10">
          <p className="text-xs text-ink-faint">
            © {year} {PERSONAL.name}. All rights reserved.
          </p>
          <div className="flex gap-3">
            {socialIcons.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-ink-muted hover:text-amethyst-bright hover:shadow-glow transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
