// Navbar.jsx
// Mini Project — Logo, navigation links, CTA button.

import { useState } from "react";
import Button from "./Button";

const LINKS = ["Features", "Products", "Skills", "Team"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-pine-950/85 backdrop-blur-md border-b border-pine-800">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-plum-600 flex items-center justify-center font-display text-pine-950 text-sm font-bold">
            M
          </span>
          <span className="font-display text-lg text-cream-100 tracking-wide">
            Meridian<span className="text-terracotta-400"> Labs</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-cream-400">
          {LINKS.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} className="hover:text-terracotta-400 transition-colors">
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button text="Contact Us" variant="secondary" size="sm" />
        </div>

        <button
          className="md:hidden text-cream-100 text-2xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "×" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4 border-t border-pine-800">
          {LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="font-mono text-xs uppercase tracking-widest text-cream-400 hover:text-terracotta-400"
            >
              {link}
            </a>
          ))}
          <Button text="Contact Us" variant="secondary" size="sm" />
        </div>
      )}
    </header>
  );
}
