import React, { useMemo, useState, useEffect } from "react";
import Header from "./Components/Header";
import Filters from "./Components/Filters";
import BlogList from "./Components/BlogList";
import Pagination from "./Pagination";
import Footer from "./Footer";
import postsData from "./data/posts";

 console.log("Loaded posts:", postsData);
export default function App() {
  // ------- UI State -------
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 6;

  // scroll to top on page change (so footer doesn't stick)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, category, query]);

  // ------- Derived Data -------
  const categories = useMemo(() => {
    const set = new Set(["All"]);
    postsData.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, []);

  const filtered = useMemo(() => {
    let out = postsData;
    if (category !== "All") out = out.filter((p) => p.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      out = out.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    return out;
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const pageSlice = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  const onCategoryChange = (c) => {
    setCategory(c);
    setPage(1);
  };
  const onSearchChange = (val) => {
    setQuery(val);
    setPage(1);
  };

  return (
    <div className="site-wrap">
      <Header />

      <main className="container">
        <Filters
          categories={categories}
          category={category}
          onCategoryChange={onCategoryChange}
          query={query}
          onSearchChange={onSearchChange}
        />

        <BlogList posts={pageSlice} />

        <Pagination
          current={currentPage}
          total={totalPages}
          onChange={(p) => setPage(p)}
        />
      </main>

      <Footer />
    </div>
  );
}
