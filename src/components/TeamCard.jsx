// TeamCard.jsx
// Task 5 — Team Section (also required by the Mini Project's Team section)
// Accepts: name, position, department, image, socials (object)
// Rendered via .map() over a members array in App.jsx.

export default function TeamCard({ name, position, department, image, socials = {} }) {
  return (
    <div className="text-center group">
      <div className="relative mx-auto w-32 h-32 mb-4">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500 to-plum-600 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
        <img
          src={image}
          alt={name}
          className="relative w-32 h-32 rounded-full object-cover border-2 border-pine-700 group-hover:border-terracotta-400 transition-colors duration-300"
        />
      </div>

      <h4 className="font-display text-cream-100 text-base">{name}</h4>
      <p className="text-terracotta-400 text-sm">{position}</p>
      <p className="text-cream-400 text-xs font-mono uppercase tracking-wider mt-1">
        {department}
      </p>

      <div className="flex justify-center gap-3 mt-3">
        {Object.entries(socials).map(([platform, url]) => (
          <a
            key={platform}
            href={url}
            target="_blank"
            rel="noreferrer"
            className="text-cream-400 hover:text-emerald-400 text-xs font-mono transition-colors"
            aria-label={platform}
          >
            {platform}
          </a>
        ))}
      </div>
    </div>
  );
}
