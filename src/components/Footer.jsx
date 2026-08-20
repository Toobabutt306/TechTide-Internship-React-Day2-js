// Footer.jsx
// Mini Project — Company information, links, social media.

const FOOTER_LINKS = {
  Product: ["Features", "Products", "Pricing", "Changelog"],
  Company: ["About", "Careers", "Team", "Contact"],
  Resources: ["Docs", "Guides", "Support", "Status"],
};

const SOCIALS = ["GitHub", "LinkedIn", "Twitter"];

export default function Footer() {
  return (
    <footer className="border-t border-pine-800 bg-pine-900/60 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-plum-600 flex items-center justify-center font-display text-pine-950 text-xs font-bold">
              M
            </span>
            <span className="font-display text-cream-100">Meridian Labs</span>
          </div>
          <p className="text-cream-400 text-sm leading-relaxed max-w-xs">
            Reusable, well-mapped building blocks for teams shipping tech
            products at speed.
          </p>
        </div>

        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading}>
            <h5 className="font-mono text-xs uppercase tracking-widest text-terracotta-400 mb-4">
              {heading}
            </h5>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-cream-400 text-sm hover:text-emerald-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6 border-t border-pine-800 flex flex-col-reverse md:flex-row items-center justify-between gap-4">
        <p className="text-cream-600 text-xs font-mono">
          © 2026 Meridian Labs. Built for the TechTide Internship Program.
        </p>
        <div className="flex gap-5">
          {SOCIALS.map((s) => (
            <a key={s} href="#" className="text-cream-400 hover:text-terracotta-400 text-xs font-mono uppercase tracking-widest transition-colors">
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
