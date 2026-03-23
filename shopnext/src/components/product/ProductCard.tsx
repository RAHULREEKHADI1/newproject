"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/lib/cartContext";
import styles from "./ProductCard.module.css";

interface Props {
  product: Product;
  // priority=true for above-the-fold cards (e.g. first 4 on homepage)
  // priority=false (default) enables lazy loading for below-fold cards
  priority?: boolean;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="stars" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} aria-hidden="true">
          {star <= Math.round(rating) ? "★" : "☆"}
        </span>
      ))}
      <span style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
        ({rating.toFixed(1)})
      </span>
    </div>
  );
}

export default function ProductCard({ product, priority = false }: Props) {
  const { addItem } = useCart();

  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);

  return (
    <article className={styles.card}>
      {/* Discount badge */}
      {product.discountPercentage > 0 && (
        <span className={styles.discountBadge} aria-label={`${Math.round(product.discountPercentage)}% discount`}>
          -{Math.round(product.discountPercentage)}%
        </span>
      )}

      {/* Product image */}
      <Link href={`/products/${product.id}`} className={styles.imageWrapper}>
        <Image
          src={product.thumbnail}
          alt={`${product.title} - ${product.category} product`}
          fill
          sizes="(max-width: 480px) 50vw, (max-width: 1024px) 33vw, 25vw"
          style={{ objectFit: "cover" }}
          // priority=true disables lazy loading for LCP images above the fold
          // priority=false (default) = lazy load — saves bandwidth for offscreen images
          priority={priority}
          loading={priority ? "eager" : "lazy"}
        />
      </Link>

      <div className={styles.body}>
        <span className={`badge badge-blue ${styles.category}`}>
          {product.category}
        </span>

        <Link href={`/products/${product.id}`}>
          {/* h3 inside article — correct heading hierarchy under page h1/h2 */}
          <h3 className={styles.title}>{product.title}</h3>
        </Link>

        <StarRating rating={product.rating} />

        <div className={styles.priceRow}>
          <span className={styles.price}>${discountedPrice.toFixed(2)}</span>
          {product.discountPercentage > 0 && (
            <span className={styles.originalPrice}>
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>

        <span
          className={`badge ${
            product.availabilityStatus === "In Stock"
              ? "badge-green"
              : product.availabilityStatus === "Low Stock"
              ? "badge-yellow"
              : "badge-red"
          }`}
        >
          {product.availabilityStatus}
        </span>

        <button
          className={`btn btn-primary ${styles.addBtn}`}
          onClick={() => addItem(product)}
          disabled={product.stock === 0}
          aria-label={`Add ${product.title} to cart`}
        >
          🛒 Add to Cart
        </button>
      </div>
    </article>
  );
}
