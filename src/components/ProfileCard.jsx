// ProfileCard.jsx
// Task 1 — Reusable Profile Card
// Accepts: name, role, university, image, description
// Rendered 3+ times in App.jsx with different props instead of 3 separate components.

export default function ProfileCard({ name, role, university, image, description }) {
  return (
    <div className="group relative bg-pine-800 border border-pine-700 rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50">
      <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-emerald-600/10 blur-2xl group-hover:bg-terracotta-500/10 transition-colors duration-300" />

      <div className="relative flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500/40"
        />
        <div>
          <h3 className="font-display text-lg text-cream-100">{name}</h3>
          <p className="text-terracotta-400 text-sm font-medium">{role}</p>
        </div>
      </div>

      <p className="relative mt-4 text-cream-400 text-xs uppercase tracking-widest font-mono">
        {university}
      </p>
      <p className="relative mt-3 text-cream-200/80 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
