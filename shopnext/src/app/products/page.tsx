"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { products, getCategories } from "@/lib/products";
import ProductCard from "@/components/product/ProductCard";
import styles from "./page.module.css";
import { Suspense } from "react";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const categories = getCategories();

  const filtered = useMemo(() => {
    let result = [...products];
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    switch (sortBy) {
      case "price-asc":  result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "rating":     result.sort((a, b) => b.rating - a.rating); break;
      case "name":       result.sort((a, b) => a.title.localeCompare(b.title)); break;
    }
    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="container">
      <div className={styles.header}>
        {/* h1 for this page */}
        <div>
          <h1 className="section-title">All Products</h1>
          <p className="section-subtitle">
            Showing {filtered.length} of {products.length} products
          </p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <input
          type="search"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
          aria-label="Search products"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className={styles.sortSelect}
          aria-label="Sort products"
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      <div className={styles.layout}>
        {/* Sidebar: category filter */}
        <aside className={styles.sidebar} aria-label="Filter by category">
          <h2 className={styles.sidebarTitle}>Categories</h2>
          <ul className={styles.catList} role="list">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  className={`${styles.catBtn} ${selectedCategory === cat ? styles.catActive : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  <span className={styles.catCount}>
                    {cat === "all"
                      ? products.length
                      : products.filter((p) => p.category === cat).length}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className={styles.empty}>
              <p>😕 No products found. Try a different search or category.</p>
              <button
                className="btn btn-outline"
                onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <section className="section">
      <Suspense fallback={<div className="container">Loading products…</div>}>
        <ProductsContent />
      </Suspense>
    </section>
  );
}
