import React from "react";

export default function Header() {
  return (
    <header className="hero">
      <div className="hero-inner">
        <h1 className="hero-title">My Personal Blog</h1>
        <p className="hero-sub">
          Thoughts on <strong>Tech</strong>, <strong>Travel</strong>, and{" "}
          <strong>Food</strong> — with tips, stories, and guides.
        </p>
      </div>
      <div className="hero-wave" aria-hidden />
    </header>
  );
}
