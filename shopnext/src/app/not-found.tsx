import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ padding: "6rem 0", textAlign: "center" }}>
      <div className="container">
        <p style={{ fontSize: "5rem" }}>😕</p>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.75rem" }}>
          Page Not Found
        </h1>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
