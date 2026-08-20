// ProductCard.jsx
// Task 3 — Product Cards (also reused in the Mini Project's Products section)
// Accepts: image, name, category, price, rating, availability, and the Button props
// Rendered via .map() over a products array in App.jsx.

import Button from "./Button";

export default function ProductCard({
  image,
  name,
  category,
  price,
  rating,
  availability,
  buttonText,
  onButtonClick,
}) {
  const inStock = availability === "In Stock";

  return (
    <div className="bg-pine-800 border border-pine-700 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-terracotta-500/50 hover:-translate-y-1">
      <div className="h-40 overflow-hidden bg-pine-900">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <span className="text-[11px] uppercase tracking-widest text-plum-500 font-mono mb-1">
          {category}
        </span>
        <h3 className="font-display text-lg text-cream-100 mb-2">{name}</h3>

        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={i < Math.round(rating) ? "text-terracotta-400" : "text-pine-700"}
            >
              ★
            </span>
          ))}
          <span className="text-cream-400 text-xs ml-1">({rating})</span>
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-pine-700">
          <div>
            <p className="font-display text-xl text-emerald-400">{price}</p>
            <p className={`text-[11px] font-mono ${inStock ? "text-emerald-500" : "text-terracotta-500"}`}>
              {availability}
            </p>
          </div>
          <Button text={buttonText} variant="primary" size="sm" onClick={onButtonClick} />
        </div>
      </div>
    </div>
  );
}
