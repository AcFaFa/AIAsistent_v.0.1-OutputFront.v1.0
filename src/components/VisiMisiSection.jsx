import React from "react";

export default function VisiMisiSection({ config, theme }) {
  // VisiMisi: 
  // layout: split        # stacked | split | cards
  // align: center            # left | center
  // title: "Visi & Misi"
  // visi:
  //   title: "Visi"
  //   text: "Menjadi sekolah unggul dalam prestasi, berkarakter, dan berdaya saing global."
  // misi:
  //   title: "Misi"
  //   items:
  //     - "Menyelenggarakan pendidikan berbasis kompetensi."
  //     - "Membentuk karakter peserta didik yang berakhlak mulia."
  //     - "Mengembangkan potensi akademik dan non-akademik."
  //     - "Meningkatkan profesionalisme tenaga pendidik."
  if (!config || !theme) return null;

  const {
    title = "Visi & Misi",
    layout = "stacked", // stacked | split | cards
    align = "left",
    visi,
    misi,
  } = config;

  const alignClass =
    align === "center" ? "text-center" : "text-left";

  const layoutClass =
    layout === "split" || layout === "cards"
      ? "grid md:grid-cols-2 gap-8"
      : "space-y-6";

  const isCard = layout === "cards";

  const baseBoxClass = "p-6 rounded-xl";

  const cardStyle = isCard
    ? {
        backgroundColor: theme.colors.card_bg,
        color: theme.colors.card_text,
      }
    : {
        color: theme.colors.text,
      };

  return (
    <section>
      {/* Title */}
      <h2
        className={`text-2xl font-bold mb-8 ${alignClass}`}
        style={{
          color: theme.colors.primary,
          fontFamily: theme.font.heading,
        }}
      >
        {title}
      </h2>

      <div className={layoutClass}>
        {/* VISI */}
        {visi && (
          <div
            className={`${baseBoxClass} ${
              isCard ? "shadow" : ""
            }`}
            style={cardStyle}
          >
            <h3 className="font-semibold mb-2">
              {visi.title || "Visi"}
            </h3>
            <p>{visi.text}</p>
          </div>
        )}

        {/* MISI */}
        {misi?.items && (
          <div
            className={`${baseBoxClass} ${
              isCard ? "shadow" : ""
            }`}
            style={cardStyle}
          >
            <h3 className="font-semibold mb-3">
              {misi.title || "Misi"}
            </h3>
            <ul className="list-disc ml-5 space-y-2">
              {misi.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}