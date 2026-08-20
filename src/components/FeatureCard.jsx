// FeatureCard.jsx
// Mini Project — reusable feature card for the Features section.
// Accepts: icon, title, description

export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="relative bg-pine-800/50 border border-pine-700 rounded-2xl p-6 hover:border-emerald-500/40 transition-colors duration-300">
      <div className="w-12 h-12 rounded-xl bg-emerald-600/15 flex items-center justify-center text-2xl mb-4">
        {icon}
      </div>
      <h3 className="font-display text-cream-100 text-lg mb-2">{title}</h3>
      <p className="text-cream-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
