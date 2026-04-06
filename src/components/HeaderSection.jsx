import React from "react";

export default function HeaderSection({ config, theme }) {
  // header_section:
  // title: "Judul Halaman"     # ✅ wajib
  // subtitle: "Subjudul opsional" # ⚪ optional
  // layout: centered           # ⚪ centered | overlay | minimal | banner
  // align: left                # ⚪ left | center | right
  // padding: "4rem 0"          # ⚪ khusus default layout
  // background: "/bg.jpg"      # ⚪ belum dipakai langsung

  if (!config || !theme || !config.title) return null;

  const {
    title,
    subtitle,
    layout, // centered | overlay | minimal | banner
    align = "left",
    background,
    padding = "4rem 0",
  } = config;

  const textAlign =
    align === "center"
      ? "text-center"
      : align === "right"
      ? "text-right"
      : "text-left";

  /* ================= MINIMAL ================= */
  if (layout === "minimal") {
    return (
      <section
        style={{
          padding: "2rem 0",
          borderBottom: `1px solid ${theme.colors.secondary}`,
          backgroundColor: theme.colors.bg,
        }}
      >
        <div className={`max-w-5xl mx-auto px-4 ${textAlign}`}>
          <h1
            style={{
              fontFamily: theme.font.heading,
              color: theme.colors.primary,
              fontSize: "1.6rem",
            }}
          >
            {title}
          </h1>

          {subtitle && (
            <p className="text-sm opacity-70">{subtitle}</p>
          )}
        </div>
      </section>
    );
  }

  /* ================= OVERLAY ================= */
  if (layout === "overlay") {
    return (
      <section
        className="relative py-20"
        style={{
          background: theme.colors.bg,
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div
          className={`relative z-10 max-w-4xl mx-auto px-6 ${textAlign}`}
        >
          <h1
            style={{
              fontFamily: theme.font.heading,
              color: "#fff",
              fontSize: "2.8rem",
            }}
          >
            {title}
          </h1>

          {subtitle && (
            <p className="text-white/80 mt-2">{subtitle}</p>
          )}
        </div>
      </section>
    );
  }

  /* ================= BANNER ================= */
  if (layout === "banner") {
    return (
      <section
        className="py-16"
        style={{
          background:
            `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
        }}
      >
        <div className={`max-w-5xl mx-auto px-4 ${textAlign}`}>
          <h1
            style={{
              fontFamily: theme.font.heading,
              color: "#fff",
              fontSize: "2.6rem",
            }}
          >
            {title}
          </h1>

          {subtitle && (
            <p className="text-white/90 mt-3">{subtitle}</p>
          )}
        </div>
      </section>
    );
  }

  /* ================= DEFAULT CENTERED ================= */
  return (
    <section
      style={{
        padding,
        backgroundColor: theme.colors.bg,
      }}
    >
      <div className={`max-w-4xl mx-auto px-6 ${textAlign}`}>
        <h1
          style={{
            fontFamily: theme.font.heading,
            color: theme.colors.primary,
            fontSize: "2.4rem",
          }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="mt-2"
            style={{
              color: theme.colors.text,
              opacity: 0.8,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}