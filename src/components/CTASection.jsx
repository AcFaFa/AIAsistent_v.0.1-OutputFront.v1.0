import React from "react";

export default function CTASection({ config, theme }) {
  // cta:
  // layout: minimal  # center | split | cards | minimal | list
  // title: "Pendaftaran Peserta Didik Baru"
  // description: "Ayo bergabung bersama kami"
  // items:
  //   - title: "PPDB"
  //     link: "/signup"           
  //     description: "Mulai gratis" 
  //     icon: "📧"                 
  //     value: "hello@email.com"
  if (!config || !theme) return null;

  const {
    title,
    description,
    layout, // center | split | cards | minimal
    items = [],
  } = config;
  
  /* ---------------- LIST (CONTACT INFO) ---------------- */
  if (layout === "list") {
    return (
      <section>
        {title && (
          <h2
            className="text-2xl font-bold mb-6"
            style={{ color: theme.colors.primary }}
          >
            {title}
          </h2>
        )}

        <div className="space-y-4">
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              className="flex items-start gap-4 p-4 rounded-lg transition hover:shadow"
              style={{
                backgroundColor: theme.colors.card_bg,
                border: `1px solid ${theme.colors.secondary}`,
              }}
            >
              {/* Icon */}
              <span className="text-xl">{item.icon}</span>

              {/* Content */}
              <div>
                <div
                  className="font-semibold"
                  style={{ color: theme.colors.primary }}
                >
                  {item.title}
                </div>

                <div className="text-sm opacity-80"
                  style={{ color: theme.colors.primary }}
                >
                  {item.value}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    );
  }

  /* ---------------- CENTER ---------------- */
  if (layout === "center") {
    return (
      <section
        className="p-8 rounded-xl text-center"
        style={{ backgroundColor: theme.colors.button_bg }}
      >
        <h2
          className="text-2xl font-bold mb-2"
          style={{ color: theme.colors.button_text }}
        >
          {title}
        </h2>
  
        {description && (
          <p className="mb-4" style={{ color: theme.colors.button_text }}>
            {description}
          </p>
        )}
  
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              className="inline-block px-6 py-3 rounded-lg font-semibold"
              style={{
                backgroundColor: theme.colors.button_bg,
                color: theme.colors.button_text,
              }}
            >
              {item.title}
            </a>
          ))}
        </div>
      </section>
    );
  }
  
  /* ---------------- SPLIT ---------------- */
  if (layout === "split") {
    return (
      <section
        className="flex flex-col md:flex-row items-center justify-between p-8 rounded-xl gap-6"
        style={{ backgroundColor: theme.colors.primary }}
      >
        <div>
          <h2 className="text-2xl font-bold" style={{ color: theme.colors.button_text }}>
            {title}
          </h2>
          {description && (
            <p style={{ color: theme.colors.button_text }}>
              {description}
            </p>
          )}
        </div>

        <div className="flex gap-3 flex-wrap">
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              className="px-6 py-3 rounded-lg font-semibold"
              style={{
                backgroundColor: theme.colors.button_bg,
                color: theme.colors.button_text,
              }}
            >
              {item.title}
            </a>
          ))}
        </div>

      </section>
    );
  }

  /* ---------------- CARDS (AKSES CEPAT) ---------------- */
  if (layout === "cards") {
    return (
      <section>
        {title && (
          <h2
            className="text-2xl font-bold mb-6"
            style={{ color: theme.colors.primary }}
          >
            {title}
          </h2>
        )}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              className="group p-6 rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg"
              style={{
                backgroundColor: theme.colors.card_bg,
                border: `1px solid ${theme.colors.secondary}`,
              }}
            >
              {/* Icon */}
              <div
                className="mb-4 w-10 h-10 flex items-center justify-center rounded-lg"
                style={{ backgroundColor: theme.colors.primary + "22" }}
              >
                <span
                  className="text-lg font-bold"
                  style={{ color: theme.colors.primary }}
                >
                  →
                </span>
              </div>

              <h3
                className="font-semibold text-lg mb-1"
                style={{ color: theme.colors.primary }}
              >
                {item.title}
              </h3>

              {item.description && (
                <p className="text-sm opacity-80">
                  {item.description}
                </p>
              )}

              <div
                className="mt-4 text-sm font-semibold opacity-0 group-hover:opacity-100 transition"
                style={{ color: theme.colors.primary }}
              >
                Buka →
              </div>
            </a>
          ))}
        </div>
      </section>
    );
  }

  /* ---------------- MINIMAL ---------------- */
  if (layout === "minimal") {
    return (
      <section className="flex justify-center">
        <div
          className="flex items-center gap-4 px-6 py-4 rounded-xl"
          style={{
            backgroundColor: theme.colors.card_bg,
            border: `1px solid ${theme.colors.secondary}`,
          }}
        >
          <span
            className="text-sm"
            style={{ color: theme.colors.text }}
          >
            {title || "Butuh info lebih lanjut?"}
          </span>

          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              className="font-semibold underline underline-offset-4"
              style={{ color: theme.colors.primary }}
            >
              {item.title}
            </a>
          ))}

        </div>
      </section>
    );
  }

}