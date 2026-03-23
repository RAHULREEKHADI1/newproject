import styles from "./page.module.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore ShopNext services — express delivery, easy returns, 24/7 support, gift wrapping, loyalty rewards and flexible membership plans.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    icon: "🚚",
    title: "Express Delivery",
    description:
      "Get your orders delivered within 24 hours. We partner with the top logistics companies to ensure your items arrive fast and intact.",
    features: ["Same-day dispatch", "Real-time tracking", "Insured shipping"],
    price: "Free on orders $50+",
  },
  {
    icon: "↩️",
    title: "Easy Returns",
    description:
      "Not satisfied? Return anything within 30 days, no questions asked. Our returns process is simple, fast, and completely hassle-free.",
    features: ["30-day window", "Free return shipping", "Instant refund"],
    price: "Always free",
  },
  {
    icon: "💬",
    title: "24/7 Customer Support",
    description:
      "Our support team is available around the clock via live chat, email, or phone. We're here whenever you need us.",
    features: ["Live chat", "Email & phone", "Average reply < 2 min"],
    price: "Included",
  },
  {
    icon: "🎁",
    title: "Gift Wrapping",
    description:
      "Make every purchase special. Add premium gift wrapping and a personal message to any order at checkout.",
    features: ["Premium packaging", "Custom message", "Multiple styles"],
    price: "From $4.99",
  },
  {
    icon: "🔒",
    title: "Secure Payments",
    description:
      "Your payment information is always safe. We use industry-standard 256-bit SSL encryption and never store your card details.",
    features: ["SSL encrypted", "PCI compliant", "Multiple payment options"],
    price: "No extra charge",
  },
  {
    icon: "⭐",
    title: "Loyalty Program",
    description:
      "Earn points on every purchase and redeem them for discounts on future orders. The more you shop, the more you save.",
    features: ["Points on every order", "Exclusive member deals", "Tier rewards"],
    price: "Free to join",
  },
];

const plans = [
  {
    name: "Basic",
    price: "Free",
    color: "var(--color-border)",
    features: [
      "Standard 5–7 day delivery",
      "Email support",
      "30-day returns",
      "Basic loyalty points",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Plus",
    price: "$9.99/mo",
    color: "var(--color-primary)",
    features: [
      "Express 1–2 day delivery",
      "Priority support 24/7",
      "Free returns always",
      "2x loyalty points",
      "Early access to deals",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Business",
    price: "$29.99/mo",
    color: "#7c3aed",
    features: [
      "Same-day delivery",
      "Dedicated account manager",
      "Bulk order discounts",
      "5x loyalty points",
      "Custom invoicing",
      "API access",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Our Services</h1>
          <p className={styles.heroSubtitle}>
            We go beyond just selling products — we deliver an exceptional
            shopping experience from browse to doorstep.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">What We Offer</h2>
          <p className="section-subtitle">
            Everything you need for a great shopping experience
          </p>
          <div className={styles.servicesGrid}>
            {services.map((s) => (
              <div key={s.title} className={styles.serviceCard}>
                <span className={styles.serviceIcon}>{s.icon}</span>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceDesc}>{s.description}</p>
                <ul className={styles.featureList}>
                  {s.features.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>
                <div className={styles.servicePrice}>{s.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className={`section ${styles.pricingSection}`}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: "center" }}>
            Membership Plans
          </h2>
          <p
            className="section-subtitle"
            style={{ textAlign: "center", marginBottom: "2.5rem" }}
          >
            Choose the plan that fits your shopping needs
          </p>
          <div className={styles.plansGrid}>
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`${styles.planCard} ${plan.highlight ? styles.planHighlight : ""}`}
              >
                {plan.highlight && (
                  <span className={styles.popularBadge}>Most Popular</span>
                )}
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planPrice}>{plan.price}</p>
                <ul className={styles.planFeatures}>
                  {plan.features.map((f) => (
                    <li key={f}>
                      <span className={styles.checkmark}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`btn ${plan.highlight ? "btn-primary" : "btn-outline"} ${styles.planBtn}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <h2>Ready to experience better shopping?</h2>
          <p>Join thousands of happy customers today.</p>
          <div className={styles.ctaActions}>
            <Link href="/products" className="btn btn-primary">
              Browse Products
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.5)" }}>
              Talk to Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
