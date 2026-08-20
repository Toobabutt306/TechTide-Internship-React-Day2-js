// Hero.jsx
// Mini Project — Heading, description, CTA button, image.

import Button from "./Button";

export default function Hero() {
  return (
    <section id="top" className="relative max-w-6xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32">
      {/* contour-line signature motif */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.15] -z-10"
        viewBox="0 0 800 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M-20,80 C150,20 300,140 450,70 S700,10 820,90" fill="none" stroke="#3E9679" strokeWidth="1.5" />
        <path d="M-20,140 C150,80 300,200 450,130 S700,70 820,150" fill="none" stroke="#7C4869" strokeWidth="1.5" />
        <path d="M-20,200 C150,140 300,260 450,190 S700,130 820,210" fill="none" stroke="#E2703F" strokeWidth="1.5" />
      </svg>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-terracotta-400 border border-terracotta-500/30 rounded-full px-3 py-1 mb-6">
            Infrastructure for builders
          </span>
          <h1 className="font-display text-4xl md:text-5xl leading-tight text-cream-100 mb-6">
            Chart the shortest line between an idea and a shipped product.
          </h1>
          <p className="text-cream-400 text-base md:text-lg mb-8 max-w-md">
            Meridian Labs builds the tooling, components, and infrastructure
            teams use to launch products faster — without rebuilding the same
            card twelve different ways.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button text="Learn More" variant="primary" size="lg" />
            <Button text="View Details" variant="secondary" size="lg" />
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-emerald-600/20 to-plum-600/20 blur-2xl" />
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
            alt="Team collaborating on a product dashboard"
            className="relative rounded-3xl border border-pine-700 w-full h-80 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
