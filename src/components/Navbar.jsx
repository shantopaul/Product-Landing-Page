import { Menu, Rocket, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "../data/navLinks.js";
import Container from "./Container.jsx";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          onClick={closeMenu}
          className="flex items-center gap-2 text-lg font-bold text-slate-950"
          aria-label="FlowPilot home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/20">
            <Rocket aria-hidden="true" size={18} />
          </span>
          FlowPilot
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-brand-600"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#signup"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2"
          >
            Start Free Trial
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2 md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </Container>

      {isOpen ? (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="space-y-2 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-brand-600"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#signup"
              onClick={closeMenu}
              className="mt-3 block rounded-full bg-brand-600 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-brand-700"
            >
              Start Free Trial
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
