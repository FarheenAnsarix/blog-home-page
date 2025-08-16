import React from "react";

export default function BlogCard({ post }) {
  const { title, date, category, description, image, readTime } = post;

  return (
    <article className="card blog-card hover-pop">
      <div className="thumb">
        {/* If image fails to load, keep layout pretty */}
        <img
          src={image}
          alt={title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop";
          }}
        />
        <span className="chip">{category}</span>
      </div>

      <div className="content">
        <h3 className="title">{title}</h3>
        <div className="meta">
          <span>{date}</span>
          <span>•</span>
          <span>{readTime} min read</span>
        </div>
        <p className="desc">{description}</p>

        <button className="btn ghost">Read more</button>
      </div>
    </article>
  );
}
