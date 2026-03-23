"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cartContext";
import styles from "./page.module.css";

export default function CartPage() {
  const { items, totalItems, totalPrice, removeItem, updateQuantity, clearCart } =
    useCart();

  if (items.length === 0) {
    return (
      <section className="section">
        <div className={`container ${styles.emptyCart}`}>
          <span className={styles.emptyIcon}>🛒</span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven&apos;t added anything yet.</p>
          <Link href="/products" className="btn btn-primary">
            Start Shopping →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className={styles.pageHeader}>
          <h1 className="section-title">Shopping Cart</h1>
          <span className={styles.itemCount}>{totalItems} item{totalItems !== 1 ? "s" : ""}</span>
        </div>

        <div className={styles.layout}>
          {/* Cart Items List */}
          <div className={styles.itemsList}>
            <div className={styles.listHeader}>
              <button
                className="btn btn-outline"
                style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}
                onClick={clearCart}
              >
                Clear All
              </button>
            </div>

            {items.map((item) => {
              const linePrice = item.price * item.quantity;
              return (
                <div key={item.id} className={styles.cartItem}>
                  {/* Image */}
                  <Link href={`/products/${item.id}`} className={styles.cartImage}>
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="100px"
                      style={{ objectFit: "cover" }}
                    />
                  </Link>

                  {/* Info */}
                  <div className={styles.cartInfo}>
                    <Link href={`/products/${item.id}`}>
                      <h3 className={styles.cartTitle}>{item.title}</h3>
                    </Link>
                    <span className="badge badge-blue">{item.category}</span>
                    <p className={styles.cartUnitPrice}>
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className={styles.qtyControls}>
                    <button
                      className={styles.qtyBtn}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className={styles.qtyValue}>{item.quantity}</span>
                    <button
                      className={styles.qtyBtn}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  {/* Line Total */}
                  <div className={styles.lineTotal}>
                    <span>${linePrice.toFixed(2)}</span>
                  </div>

                  {/* Remove */}
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <aside className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>

            <div className={styles.summaryRows}>
              <div className={styles.summaryRow}>
                <span>Subtotal ({totalItems} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span className={styles.freeShip}>FREE</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Tax (8%)</span>
                <span>${(totalPrice * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>${(totalPrice * 1.08).toFixed(2)}</span>
            </div>

            <button className={`btn btn-primary ${styles.checkoutBtn}`}>
              Proceed to Checkout →
            </button>

            <Link href="/products" className={styles.continueLink}>
              ← Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
