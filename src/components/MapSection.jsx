import React from "react";

export default function MapSection({ config, theme }) {
  // type: map
  // config:
  // title: Lokasi Kami
  // layout: boxed   # full | boxed | split
  // height: 400
  // mapUrl: https://www.google.com/maps?q=-6.2,106.8&output=embed

  if (!config?.mapUrl) return null;

  const {
    title,
    layout = "boxed", // boxed | full | split
    height = 400,
    mapUrl,
  } = config;

  /* ---------------- FULL ---------------- */
  if (layout === "full") {
    return (
      <section>
        <iframe
          src={mapUrl}
          width="100%"
          height={height}
          className="border-0"
          loading="lazy"
          allowFullScreen
        />
      </section>
    );
  }

  /* ---------------- BOXED ---------------- */
  if (layout === "boxed") {
    return (
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          {title && (
            <h3
              className="text-2xl font-bold mb-6"
              style={{
                color: theme.colors.primary,
                fontFamily: theme.font.heading,
              }}
            >
              {title}
            </h3>
          )}

          <div className="rounded-xl overflow-hidden shadow">
            <iframe
              src={mapUrl}
              width="100%"
              height={height}
              loading="lazy"
              className="border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- SPLIT ---------------- */
  if (layout === "split") {
    return (
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6 items-center">
          <div>
            {title && (
              <h3
                className="text-2xl font-bold mb-4"
                style={{ color: theme.colors.primary }}
              >
                {title}
              </h3>
            )}
            <p style={{ color: theme.colors.text }}>
              Temukan lokasi kami melalui peta berikut.
            </p>
          </div>

          <div className="rounded-xl overflow-hidden shadow">
            <iframe
              src={mapUrl}
              width="100%"
              height={height}
              loading="lazy"
              className="border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    );
  }
}