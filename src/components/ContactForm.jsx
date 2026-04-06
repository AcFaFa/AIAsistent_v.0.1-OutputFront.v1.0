import React, { useState } from "react";

export default function ContactForm({ config, onSubmit, theme }) {
  // contact_form:
  // title: "Hubungi Kami"        
  // description: "Silakan kirim pesan" 
  // layout: center               # center | split | card | minimal
  // submitLabel: "Kirim Pesan"  
  if (!theme || !config) return null;

  const {
    title,
    description,
    layout = "center", // center | split | minimal | card
    submitLabel = "Kirim Pesan",
  } = config;

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const update = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setLoading(true);
    await onSubmit?.(form);
    setLoading(false);
    setForm({ name: "", email: "", message: "" });
  };

  /* ================= FORM BODY ================= */
  const Form = (
    <form
      onSubmit={submit}
      className="space-y-4 p-6 rounded-xl shadow"
      style={{ backgroundColor: theme.colors.bg }}
    >
      <input
        placeholder="Nama"
        className="w-full px-4 py-3 rounded border"
        value={form.name}
        onChange={(e) => update("name", e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full px-4 py-3 rounded border"
        value={form.email}
        onChange={(e) => update("email", e.target.value)}
        required
      />

      <textarea
        placeholder="Pesan"
        rows={4}
        className="w-full px-4 py-3 rounded border"
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-lg font-semibold"
        style={{
          backgroundColor: theme.colors.primary,
          color: "#fff",
        }}
      >
        {loading ? "Mengirim..." : submitLabel}
      </button>
    </form>
  );

  /* ================= LAYOUTS ================= */

  // 🔹 CENTER (default)
  if (layout === "center") {
    return (
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          {title && <h2 className="text-3xl font-bold mb-2">{title}</h2>}
          {description && <p className="mb-8">{description}</p>}
          {Form}
        </div>
      </section>
    );
  }

  // 🔹 SPLIT
  if (layout === "split") {
    return (
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">{title}</h2>
            <p>{description}</p>
          </div>
          {Form}
        </div>
      </section>
    );
  }

  // 🔹 CARD
  if (layout === "card") {
    return (
      <section className="py-20 flex justify-center">
        <div className="w-full max-w-xl">
          {title && <h2 className="text-xl font-bold mb-4">{title}</h2>}
          {Form}
        </div>
      </section>
    );
  }

  // 🔹 MINIMAL (CTA style)
  if (layout === "minimal") {
    return (
      <section className="py-10 flex justify-center">
        <div className="flex gap-4 items-center">
          <span>{title || "Butuh bantuan?"}</span>
          <a
            href="/contact"
            className="font-semibold underline"
            style={{ color: theme.colors.primary }}
          >
            Hubungi Kami
          </a>
        </div>
      </section>
    );
  }

  return null;
}