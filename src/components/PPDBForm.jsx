import React, { useState } from "react";

export default function PPDBForm({ config, theme }) {
  // ppdbForm:
  // layout: split        # single | split | card | minimal
  // title: "Form Pendaftaran PPDB"
  // description: "Silakan isi data calon peserta didik baru"
  // submitText: "Kirim Pendaftaran"
  // majors:
  //   - value: "rpl"
  //     label: "Rekayasa Perangkat Lunak"
  //   - value: "tkj"
  //     label: "Teknik Komputer & Jaringan"
  //   - value: "mm"
  //     label: "Multimedia"
  if (!config || !theme) return null;

  const {
    layout = "single", // single | split | card | minimal
    title,
    description,
    submitText = "Daftar Sekarang",
    majors = [],
  } = config;

  const [form, setForm] = useState({
    name: "",
    nisn: "",
    school: "",
    major: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("PPDB FORM DATA:", form);
  };

  /* ================= FORM CONTENT ================= */
  const FormContent = () => (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4"
    >
      <input
        name="name"
        placeholder="Nama Lengkap"
        value={form.name}
        onChange={handleChange}
        required
        className="p-3 rounded border"
      />

      <input
        name="nisn"
        placeholder="NISN"
        value={form.nisn}
        onChange={handleChange}
        required
        className="p-3 rounded border"
      />

      <input
        name="school"
        placeholder="Asal Sekolah"
        value={form.school}
        onChange={handleChange}
        className="p-3 rounded border"
      />

      <select
        name="major"
        value={form.major}
        onChange={handleChange}
        required
        className="p-3 rounded border"
      >
        <option value="">Pilih Program Keahlian</option>
        {majors.map((m, i) => (
          <option key={i} value={m.value}>
            {m.label}
          </option>
        ))}
      </select>

      <input
        name="phone"
        placeholder="No. WhatsApp"
        value={form.phone}
        onChange={handleChange}
        className="p-3 rounded border"
      />

      <button
        type="submit"
        className="py-3 rounded font-semibold"
        style={{
          backgroundColor: theme.colors.primary,
          color: "#fff",
        }}
      >
        {submitText}
      </button>
    </form>
  );

  /* ================= LAYOUTS ================= */

  // 🟢 SINGLE (DEFAULT)
  if (layout === "single") {
    return (
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          {title && (
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: theme.colors.primary }}
            >
              {title}
            </h2>
          )}
          {description && (
            <p className="mb-6 opacity-80">{description}</p>
          )}

          <div
            className="p-6 rounded-xl shadow"
            style={{ backgroundColor: theme.colors.bg }}
          >
            <FormContent />
          </div>
        </div>
      </section>
    );
  }

  // 🔵 SPLIT
  if (layout === "split") {
    return (
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            {title && (
              <h2
                className="text-3xl font-bold mb-4"
                style={{ color: theme.colors.primary }}
              >
                {title}
              </h2>
            )}
            {description && (
              <p className="opacity-80"
                style={{ color: theme.colors.primary }}
              >{description}</p>
            )}
          </div>

          <div
            className="p-6 rounded-xl shadow"
            style={{ backgroundColor: theme.colors.bg }}
          >
            <FormContent />
          </div>
        </div>
      </section>
    );
  }

  // 🟣 CARD
  if (layout === "card") {
    return (
      <section className="py-16 flex justify-center">
        <div
          className="w-full max-w-xl p-8 rounded-2xl shadow-xl"
          style={{ backgroundColor: theme.colors.bg }}
        >
          {title && (
            <h2
              className="text-xl font-bold mb-4 text-center"
              style={{ color: theme.colors.primary }}
            >
              {title}
            </h2>
          )}
          <FormContent />
        </div>
      </section>
    );
  }

  // ⚪ MINIMAL
  if (layout === "minimal") {
    return (
      <section className="py-10">
        <div className="max-w-md mx-auto px-6">
          <FormContent />
        </div>
      </section>
    );
  }

  return null;
}