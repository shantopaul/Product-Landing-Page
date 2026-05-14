import { Github, Linkedin, Rocket, Twitter } from "lucide-react";
import { footerLinks } from "../data/footerLinks.js";
import Container from "./Container.jsx";

const socialLinks = [
  { label: "Twitter", icon: Twitter, href: "#" },
  { label: "LinkedIn", icon: Linkedin, href: "#" },
  { label: "GitHub", icon: Github, href: "https://github.com/shantopaul/Product-Landing-Page" },
];

const footerHrefByLabel = {
  Features: "#features",
  Pricing: "#pricing",
  Integrations: "#features",
  Updates: "#top",
  About: "#top",
  Careers: "#footer",
  Blog: "#footer",
  Contact: "#signup",
  "Help Center": "#faq",
  Documentation: "#faq",
  API: "#footer",
  Community: "#testimonials",
};

function Footer() {
  return (
    <footer id="footer" className="bg-slate-950 py-12 text-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-2 text-lg font-bold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600">
                <Rocket aria-hidden="true" size={18} />
              </span>
              FlowPilot
            </a>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-400">
              A modern SaaS productivity platform for teams that want cleaner workflows,
              faster collaboration, and better project visibility.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-brand-500 hover:text-white"
                    aria-label={social.label}
                  >
                    <Icon aria-hidden="true" size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-300">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a
                        href={footerHrefByLabel[link] ?? "#top"}
                        className="text-sm font-semibold text-slate-400 transition hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm font-semibold text-slate-500">
          (c) 2026 FlowPilot. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
