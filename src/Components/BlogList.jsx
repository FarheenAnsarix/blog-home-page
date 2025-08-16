import React from "react";
import BlogCard from "./BlogCard";

export default function BlogList({ posts }) {
  if (posts.length === 0) {
    return (
      <div className="empty fade-in">
        <h3>No posts found</h3>
        <p>Try a different category or search term.</p>
      </div>
    );
  }

  return (
    <section className="grid">
      {posts.map((p) => (
        <BlogCard key={p.id} post={p} />
      ))}
    </section>
  );
}
