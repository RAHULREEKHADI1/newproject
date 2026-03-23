import type { Metadata } from "next";
import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import ProductCard from "@/components/product/ProductCard";
import styles from "./page.module.css";

// Page-level SEO — overrides the layout default for this route only
export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover top-rated beauty products, fragrances, furniture and groceries at ShopNext. Shop now with free delivery and easy returns.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const featured = getFeaturedProducts(8);

  return (
    <>
      {/* ---- Hero Section ---- */}
      <section className={styles.hero} aria-label="Hero">
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <span className={`badge badge-blue`}>New Arrivals 2025</span>
            {/* h1 — only one per page, describes the main page topic */}
            <h1 className={styles.heroTitle}>
              Shop the Best
              <br />
              <span className={styles.heroAccent}>Products Online</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Discover thousands of products across beauty, fragrances,
              furniture, groceries and more — all at unbeatable prices.
            </p>
            <div className={styles.heroActions}>
              <Link href="/products" className="btn btn-primary">
                Shop Now →
              </Link>
              <Link href="/services" className="btn btn-outline">
                Our Services
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className={styles.statsGrid} aria-label="Store statistics">
            {[
              { value: "10,000+", label: "Products" },
              { value: "50K+", label: "Happy Customers" },
              { value: "4.8★", label: "Avg. Rating" },
              { value: "Free", label: "Returns" },
            ].map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Category Pills ---- */}
      <section className={`section ${styles.categories}`} aria-label="Browse categories">
        <div className="container">
          {/* h2 — section heading, below the h1 in hierarchy */}
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">
            Find exactly what you&apos;re looking for
          </p>
          <div className={styles.categoryGrid}>
            {[
              { name: "Beauty", emoji: "💄", slug: "beauty" },
              { name: "Fragrances", emoji: "🌸", slug: "fragrances" },
              { name: "Furniture", emoji: "🛋️", slug: "furniture" },
              { name: "Groceries", emoji: "🥑", slug: "groceries" },
            ].map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className={styles.categoryCard}
                aria-label={`Browse ${cat.name} products`}
              >
                <span className={styles.categoryEmoji} aria-hidden="true">{cat.emoji}</span>
                <span className={styles.categoryName}>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Featured Products ---- */}
      <section className="section" aria-label="Featured products">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Top-rated picks just for you</p>
          <div className="product-grid">
            {featured.map((product, index) => (
              // First 4 cards are likely above the fold — mark as priority
              // so Next.js preloads them and they count towards LCP score
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
              />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/products" className="btn btn-outline">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* ---- Why Choose Us Banner ---- */}
      <section className={styles.whyUs} aria-label="Why shop with us">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: "center" }}>
            Why Shop With Us?
          </h2>
          <div className={styles.whyGrid}>
            {[
              { icon: "🚚", title: "Fast Delivery", desc: "Same-day dispatch on most orders" },
              { icon: "🔒", title: "Secure Payments", desc: "256-bit SSL encrypted checkout" },
              { icon: "↩️", title: "Easy Returns", desc: "30-day hassle-free returns" },
              { icon: "💬", title: "24/7 Support", desc: "Real humans ready to help" },
            ].map((f) => (
              <div key={f.title} className={styles.whyCard}>
                <span className={styles.whyIcon} aria-hidden="true">{f.icon}</span>
                <h3 className={styles.whyTitle}>{f.title}</h3>
                <p className={styles.whyDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
