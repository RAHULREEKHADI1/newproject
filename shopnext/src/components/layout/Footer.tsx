import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <span className={styles.logo}>🛍️ ShopNext</span>
          <p>Your one-stop destination for premium products at great prices.</p>
        </div>

        {/* Quick Links */}
        <div className={styles.column}>
          <h4>Quick Links</h4>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </div>

        {/* Categories */}
        <div className={styles.column}>
          <h4>Categories</h4>
          <Link href="/products?category=beauty">Beauty</Link>
          <Link href="/products?category=fragrances">Fragrances</Link>
          <Link href="/products?category=furniture">Furniture</Link>
          <Link href="/products?category=groceries">Groceries</Link>
        </div>

        {/* Contact Info */}
        <div className={styles.column}>
          <h4>Contact</h4>
          <span>📧 hello@shopnext.com</span>
          <span>📞 +1 (555) 123-4567</span>
          <span>📍 123 Commerce St, NY</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} ShopNext. All rights reserved.</p>
      </div>
    </footer>
  );
}
