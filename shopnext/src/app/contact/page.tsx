"use client";

import { useState } from "react";
import styles from "./page.module.css";
// Note: metadata can't be exported from "use client" pages.
// For contact page SEO, add a separate layout.tsx in this folder or use a server wrapper.

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});

  // Simple client-side validation
  function validate(): boolean {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email address";
    if (!form.subject.trim()) newErrors.subject = "Subject is required";
    if (!form.message.trim()) newErrors.message = "Message is required";
    else if (form.message.trim().length < 20)
      newErrors.message = "Message must be at least 20 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      // Send to our API route
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Get in Touch</h1>
          <p className={styles.heroSubtitle}>
            Have a question, feedback, or just want to say hello? We&apos;d
            love to hear from you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            {/* Contact Form */}
            <div className={styles.formSection}>
              <h2 className={styles.formTitle}>Send us a Message</h2>
              <p className={styles.formSubtitle}>
                Fill in the form below and we&apos;ll get back to you within 24 hours.
              </p>

              {status === "success" && (
                <div className={styles.successMsg}>
                  ✅ Message sent! We&apos;ll be in touch soon.
                </div>
              )}

              {status === "error" && (
                <div className={styles.errorMsg}>
                  ❌ Something went wrong. Please try again.
                </div>
              )}

              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <span className={styles.fieldError}>{errors.name}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <span className={styles.fieldError}>{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                  >
                    <option value="">Select a topic…</option>
                    <option value="order">Order Issue</option>
                    <option value="return">Return / Refund</option>
                    <option value="product">Product Question</option>
                    <option value="shipping">Shipping Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && (
                    <span className={styles.fieldError}>{errors.subject}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Describe your question or concern in detail…"
                    value={form.message}
                    onChange={handleChange}
                  />
                  {errors.message && (
                    <span className={styles.fieldError}>{errors.message}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className={`btn btn-primary ${styles.submitBtn}`}
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Sending…" : "Send Message →"}
                </button>
              </form>
            </div>

            {/* Contact Info Sidebar */}
            <aside className={styles.infoSection}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Contact Information</h3>
                {[
                  { icon: "📧", label: "Email", value: "hello@shopnext.com" },
                  { icon: "📞", label: "Phone", value: "+1 (555) 123-4567" },
                  {
                    icon: "📍",
                    label: "Address",
                    value: "123 Commerce Street, New York, NY 10001",
                  },
                  { icon: "🕒", label: "Hours", value: "Mon–Fri 9 AM – 6 PM EST" },
                ].map((item) => (
                  <div key={item.label} className={styles.infoItem}>
                    <span className={styles.infoIcon}>{item.icon}</span>
                    <div>
                      <p className={styles.infoLabel}>{item.label}</p>
                      <p className={styles.infoValue}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* FAQ Quick Links */}
              <div className={styles.faqCard}>
                <h3 className={styles.infoTitle}>Quick Answers</h3>
                {[
                  "How do I track my order?",
                  "What is the return policy?",
                  "Do you ship internationally?",
                  "How do I cancel an order?",
                ].map((q) => (
                  <div key={q} className={styles.faqItem}>
                    <span>→</span>
                    <span>{q}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
