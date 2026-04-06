import React, { useState, useEffect } from "react";

export default function GallerySection({ config, theme }) {
  // GallerySection:
  // title: "Galeri"
  // layout: grid    # grid | masonry | slider,interval: 2000(detik) | featured | minimal
  // columns: 3
  // interval: 2000
  // items:
  //   - image: "/images/gallery1.jpg" # 🔁 wajib jika bukan video  
  // # video: "/vid1.mp4"   # 🔁 wajib jika bukan image
  // # poster: "/thumb.jpg" # ⚪ optional kalau video
  // title: "Event 2025"  
  // description: "Launching produk" 
  
  if (!theme || !config?.items?.length) return null;

  const {
    title = "Galeri",
    layout = "grid", // grid | masonry | slider | featured | minimal
    columns = 3,
    interval = 5000,
    items,
  } = config;

  /* ---------------- SLIDER STATE ---------------- */
  const [index, setIndex] = useState(0);
  const isSlider = layout === "slider";

  useEffect(() => {
    if (!isSlider) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      interval
    );
    return () => clearInterval(timer);
  }, [isSlider, items.length, interval]);

  /* ---------------- MEDIA RENDER ---------------- */
  const renderMedia = (item) => {
    if (item.video) {
      return (
        <video
          src={item.video}
          poster={item.poster}
          controls
          className="w-full h-full object-cover"
        />
      );
    }
    return (
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover"
      />
    );
  };

  /* ---------------- LAYOUT RENDER ---------------- */
  const renderLayout = () => {
    switch (layout) {
      case "masonry":
        return (
          <div
            className="columns-1 sm:columns-2 md:columns-3 gap-4"
          >
            {items.map((item, i) => (
              <div
                key={i}
                className="mb-4 break-inside-avoid rounded-xl overflow-hidden"
              >
                {renderMedia(item)}
              </div>
            ))}
          </div>
        );

      case "slider":
        const item = items[index];
        return (
          <div className="relative rounded-xl overflow-hidden">
            {renderMedia(item)}

            <div className="absolute inset-0 bg-black/40 flex items-end p-6">
              <div>
                <h3 className="text-white text-xl font-semibold">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-white/80">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        );

      case "featured":
        return (
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2 rounded-xl overflow-hidden">
              {renderMedia(items[0])}
            </div>

            <div className="space-y-4">
              {items.slice(1, 4).map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden h-32"
                >
                  {renderMedia(item)}
                </div>
              ))}
            </div>
          </div>
        );

      case "minimal":
        return (
          <div className="flex gap-4 overflow-x-auto">
            {items.map((item, i) => (
              <div
                key={i}
                className="min-w-[240px] h-40 rounded-xl overflow-hidden"
              >
                {renderMedia(item)}
              </div>
            ))}
          </div>
        );

      default: // grid
        return (
          <div
            className={`grid gap-6 sm:grid-cols-2 md:grid-cols-${columns}`}
          >
            {items.map((item, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden"
              >
                {renderMedia(item)}
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <section
      className="p-6 rounded-xl shadow"
      style={{ backgroundColor: theme.colors.card_bg }}
    >
      {title && (
        <h2
          className="text-2xl font-bold mb-6"
          style={{
            color: theme.colors.primary,
            fontFamily: theme.font.heading,
          }}
        >
          {title}
        </h2>
      )}

      {renderLayout()}
    </section>
  );
}