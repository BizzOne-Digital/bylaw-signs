"use client";

export default function ProductFilters({ active, onChange, categories }) {
  return (
    <div
      className="flex gap-3 overflow-x-auto no-scrollbar pb-1"
      role="tablist"
      aria-label="Product category filters"
    >
      {categories.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat)}
            className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold border transition-colors duration-200 ${
              isActive
                ? "bg-navy text-white border-navy"
                : "bg-white text-navy border-border hover:border-navy"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
