import React, { useState } from "react";

function AccordionFAQ({ items, theme }) {
  // ppdbFAQ:
  // title: FAQ PPDB
  // layout: accordion   # accordion | cards | minimal
  // items:
  //   - question: Bagaimana cara daftar?
  //     answer: Pendaftaran dilakukan secara online melalui website resmi sekolah.
  //   - question: Apa saja syarat dokumen?
  //     answer: Fotokopi KK, akta kelahiran, dan rapor terakhir.
  //   - question: Kapan pengumuman hasil seleksi?
  //     answer: Pengumuman dilakukan 2 minggu setelah tes seleksi.

  const [active, setActive] = useState(null);

  return (
    <div className="space-y-4">
      {items.map((faq, i) => (
        <div key={i} className="border rounded-lg overflow-hidden">
          <button
            onClick={() => setActive(active === i ? null : i)}
            className="w-full px-5 py-4 text-left font-semibold flex justify-between"
            style={{
                backgroundColor: theme.colors.bg,
                color: theme.colors.text,
              }}
          >
            {faq.question}
            <span>{active === i ? "−" : "+"}</span>
          </button>

          {active === i && (
            <div
              className="px-5 py-4 text-sm"
              style={{
                backgroundColor: theme.colors.bg,
                color: theme.colors.text,
              }}
            >
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function CardsFAQ({ items, theme }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((faq, i) => (
        <div
          key={i}
          className="p-6 rounded-xl shadow"
          style={{ backgroundColor: theme.colors.bg }}
        >
          <h4 className="font-semibold mb-2">{faq.question}</h4>
          <p className="text-sm opacity-80">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}

function MinimalFAQ({ items }) {
  return (
    <div className="space-y-3 text-sm">
      {items.map((faq, i) => (
        <p key={i}>
          <strong>{faq.question}</strong> — {faq.answer}
        </p>
      ))}
    </div>
  );
}


export default function PPDBFAQ({
  title,
  items,
  layout = "accordion",
  theme,
}) {
  if (!theme || !Array.isArray(items) || items.length === 0) return null;

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-6">
        {title && (
          <h3
            className="text-2xl font-bold mb-8 text-center"
            style={{
              color: theme.colors.primary,
              fontFamily: theme.font.heading,
            }}
          >
            {title}
          </h3>
        )}

        {layout === "accordion" && (
          <AccordionFAQ items={items} theme={theme} />
        )}

        {layout === "cards" && (
          <CardsFAQ items={items} theme={theme} />
        )}

        {layout === "minimal" && <MinimalFAQ items={items} />}
      </div>
    </section>
  );
}