"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductById, products } from "@/lib/products";
import { useCart } from "@/lib/cartContext";
import { useState } from "react";
import { Product } from "@/types";
import styles from "./page.module.css";

interface Props {
  params: { id: string };
}

export default function ProductDetailPage({ params }: Props) {
  const maybeProduct = getProductById(Number(params.id));
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  if (!maybeProduct) {
    notFound();
    return null;
  }

  const product: Product = maybeProduct;
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  function handleAddToCart() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <section className="section">
      <div className="container">
        {/* Breadcrumb — also helps Google understand site structure */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link> /
          <Link href="/products">Products</Link> /
          <Link href={`/products?category=${product.category}`}>
            {product.category}
          </Link> /
          <span aria-current="page">{product.title}</span>
        </nav>

        <div className={styles.productLayout}>
          {/* Image — priority=true because it IS the LCP element on this page */}
          <div className={styles.imageSection}>
            <div className={styles.mainImage}>
              <Image
                src={product.thumbnail}
                alt={`${product.title} — ${product.category} by ${product.brand ?? "ShopNext"}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
          </div>

          <div className={styles.detailSection}>
            <span className="badge badge-blue">{product.category}</span>
            {product.brand && <p className={styles.brand}>by {product.brand}</p>}

            {/* h1 — the product name is the main topic of this page */}
            <h1 className={styles.title}>{product.title}</h1>

            <div className="stars" style={{ fontSize: "1rem", gap: "3px" }}
              aria-label={`Rated ${product.rating.toFixed(1)} out of 5`}>
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} aria-hidden="true">
                  {s <= Math.round(product.rating) ? "★" : "☆"}
                </span>
              ))}
              <span style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
                {product.rating.toFixed(1)} / 5
              </span>
            </div>

            <div className={styles.priceBlock}>
              <span className={styles.salePrice}>${discountedPrice.toFixed(2)}</span>
              {product.discountPercentage > 0 && (
                <>
                  <span className={styles.originalPrice}>${product.price.toFixed(2)}</span>
                  <span className="badge badge-red">
                    -{Math.round(product.discountPercentage)}% OFF
                  </span>
                </>
              )}
            </div>

            <p className={styles.description}>{product.description}</p>

            <div className={styles.stockInfo}>
              <span className={`badge ${
                product.availabilityStatus === "In Stock" ? "badge-green" :
                product.availabilityStatus === "Low Stock" ? "badge-yellow" : "badge-red"
              }`}>
                {product.availabilityStatus}
              </span>
              <span className={styles.stockCount}>{product.stock} units left</span>
            </div>

            {product.tags.length > 0 && (
              <div className={styles.tags}>
                {product.tags.map((tag) => (
                  <span key={tag} className="badge badge-blue">{tag}</span>
                ))}
              </div>
            )}

            <div className={styles.actions}>
              <button
                className={`btn ${added ? "btn-outline" : "btn-primary"}`}
                onClick={handleAddToCart}
                style={{ flex: 1 }}
                aria-label={`Add ${product.title} to cart`}
              >
                {added ? "✓ Added to Cart!" : "🛒 Add to Cart"}
              </button>
              <Link href="/cart" className="btn btn-outline">View Cart</Link>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className={styles.related}>
            {/* h2 — sub-section heading below the product h1 */}
            <h2 className="section-title">Related Products</h2>
            <div className="product-grid" style={{ marginTop: "1.5rem" }}>
              {related.map((p) => {
                const relPrice = p.price * (1 - p.discountPercentage / 100);
                return (
                  <Link key={p.id} href={`/products/${p.id}`} className={styles.relatedCard}>
                    <div className={styles.relatedImage}>
                      <Image
                        src={p.thumbnail}
                        alt={p.title}
                        fill
                        sizes="25vw"
                        style={{ objectFit: "cover" }}
                        loading="lazy"
                      />
                    </div>
                    <div className={styles.relatedInfo}>
                      <p className={styles.relatedTitle}>{p.title}</p>
                      <p className={styles.relatedPrice}>${relPrice.toFixed(2)}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
