import React from "react";

export default function AchievementsSection({ config, theme }) {
  // AchievementsSection:
  // layout: slider     # media-left | grid | slider
  // title: "Prestasi"
  // maxItems: 4
  // items:
  //   - year: "2024"
  //     title: "Juara 1 LKS Tingkat Kota"
  //     description: "Bidang Rekayasa Perangkat Lunak"
  //     image: "/images/achievement1.jpg"
  //   - year: "2023"
  //     title: "Juara 2 O2SN Provinsi"
  //     description: "Cabang Atletik"
  //     image: "/images/achievement2.jpg"
  if (!theme || !config?.items?.length) return null;

  const {
    title,
    layout = "media-left",
    maxItems,
    items,
  } = config;

  const data = maxItems ? items.slice(0, maxItems) : items;

  const renderItem = (item, index) => {
    switch (layout) {
      case "grid":
        return (
          <div key={index} className="rounded-xl overflow-hidden">
            <img src={item.image} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm opacity-70">{item.year}</p>
            </div>
          </div>
        );

      case "slider":
        return (
          <div key={index} className="min-w-[300px]">
            <img src={item.image} className="h-40 w-full object-cover" />
            <h3 className="mt-2 font-medium">{item.title}</h3>
          </div>
        );

      default:
        return (
          <div
            key={index}
            className="flex gap-6 rounded-xl overflow-hidden"
            style={{ backgroundColor: theme.colors.card_bg }}
          >
            <img src={item.image} className="w-40 h-40 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-primary">{item.year}</p>
              <p className="text-sm opacity-80">{item.description}</p>
            </div>
          </div>
        );
    }
  };

  return (
    <section>
      {title && <h2 className="text-2xl font-bold mb-8">{title}</h2>}
      <div className={layout === "slider" ? "flex gap-4 overflow-x-auto" : "grid gap-6 md:grid-cols-2"}>
        {data.map(renderItem)}
      </div>
    </section>
  );
}