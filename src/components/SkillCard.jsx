// SkillCard.jsx
// Task 2 — Reusable Skill Card
// Accepts: skillName, level (0-100), experience, icon
// Rendered 5+ times in App.jsx with different props.

export default function SkillCard({ skillName, level, experience, icon }) {
  return (
    <div className="bg-pine-800/60 border border-pine-700 rounded-xl p-5 hover:bg-pine-800 transition-colors duration-300">
      <div className="flex items-center justify-between mb-3">
        <span className="text-3xl">{icon}</span>
        <span className="font-mono text-xs text-cream-400">{experience}</span>
      </div>

      <h4 className="font-display text-cream-100 text-base mb-2">{skillName}</h4>

      <div className="w-full h-1.5 bg-pine-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-600 to-terracotta-500 rounded-full"
          style={{ width: `${level}%` }}
        />
      </div>
      <p className="text-right text-[11px] text-cream-400 mt-1 font-mono">{level}%</p>
    </div>
  );
}
