import React from "react";

export default function Filters({
  categories,
  category,
  onCategoryChange,
  query,
  onSearchChange,
}) {
  return (
    <div className="filters card fade-in">
      <select
        className="select"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
      >
        {categories.map((cat) => (
          <option value={cat} key={cat}>
            {cat}
          </option>
        ))}
      </select>

      <input
        className="input"
        type="search"
        placeholder="Search posts…"
        value={query}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search posts"
      />
    </div>
  );
}
