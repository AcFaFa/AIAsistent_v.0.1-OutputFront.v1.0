import React from "react";

export default function ListSection({ config, theme }) {
  // homeAnnouncements:
  // layout: cards   # cards | compact | timeline | media | minimal | agenda | organisasi
  // title: "Pengumuman"
  // showDate: true 
  // maxItems: 3
  // items:
  //   - title: "Libur Nasional"
  // subtitle: "Kepala Sekolah"
  // image: "/images/staff/kepsek.jpg"
  // content: "Pimpinan utama sekolah"
  // date: "2020 - Sekarang"
  // description: "Upacara dan lomba 17 Agustus"
  if (!config || !theme || !config.items?.length) return null;

  const {
    title,
    layout, // cards | compact | timeline | media | minimal | agenda | testimonial
    showDate = true,
    maxItems,
    items,
  } = config;

  const data = maxItems ? items.slice(0, maxItems) : items;

  const renderItem = (item, index) => {

    // layout general
    switch (layout) {

      case "testimonial":
        return (
          <div
            key={index}
            className="p-6 rounded-xl"
            style={{
              backgroundColor: theme.colors.card_bg,
              color: theme.colors.card_text,
            }}
          >
            {/* Quote */}
            {item.content && (
              <p className="italic mb-4 opacity-90">
                “{item.content}”
              </p>
            )}

            {/* Profile */}
            <div className="flex items-center gap-4">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
              )}
              <div>
                <p className="font-semibold">{item.name}</p>
                {item.subtitle && (
                  <p className="text-sm opacity-70">
                    {item.subtitle}
                  </p>
                )}
              </div>
            </div>
          </div>
        );

      case "agenda":
        return (
          <div
            key={index}
            className="flex gap-4 p-4 rounded-xl"
            style={{
              backgroundColor: theme.colors.card_bg,
              color: theme.colors.card_text,
            }}
          >
            {/* Date Box */}
            {item.date && (
              <div
                className="flex flex-col items-center justify-center rounded-lg px-4 py-2 min-w-[70px]"
                style={{
                  backgroundColor: theme.colors.primary,
                  color: theme.colors.button_text,
                }}
              >
                <span className="text-lg font-bold">
                  {new Date(item.date).getDate()}
                </span>
                <span className="text-xs uppercase">
                  {new Date(item.date).toLocaleString("id-ID", {
                    month: "short",
                  })}
                </span>
              </div>
            )}

            {/* Content */}
            <div>
              <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
              {item.description && (
                <p className="text-sm opacity-80">{item.description}</p>
              )}
            </div>
          </div>
        );
    
      case "timeline":
        return (
          <div key={index} className="relative pl-6">
            <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-current" />
            <h3 className="font-semibold">{item.title}</h3>
            {showDate && item.date && (
              <p className="text-sm opacity-70">{item.date}</p>
            )}
            {item.content && <p className="mt-1">{item.content}</p>}
          </div>
        );

      case "media":
        return (
          <div
            key={index}
            className="flex gap-4 rounded-xl overflow-hidden"
            style={{ backgroundColor: theme.colors.card_bg }}
          >
            {item.image && (
              <img
                src={item.image}
                alt={item.title}
                className="w-32 h-32 object-cover"
              />
            )}
            <div className="p-4">
              <h3 className="font-semibold">{item.title}</h3>
              {item.content && <p className="text-sm">{item.content}</p>}
            </div>
          </div>
        );

      case "minimal":
        return (
          <div key={index}>
            <h3 className="font-medium">{item.title}</h3>
          </div>
        );

      case "compact":
        return (
          <div
            key={index}
            className="border-b pb-3 last:border-none"
            style={{
              backgroundColor: theme.colors.card_bg,
              color: theme.colors.card_text,
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-medium">{item.title}</h3>

              {showDate && item.date && (
                <span className="text-xs opacity-60 whitespace-nowrap">
                  {item.date}
                </span>
              )}
            </div>

            {item.content && (
              <p className="mt-1 text-sm opacity-80 leading-relaxed">
                {item.content}
              </p>
            )}
          </div>
        );

      case "organisasi":
        return (
          <div
            key={index}
            className="rounded-xl overflow-hidden text-center p-4"
            style={{
              backgroundColor: theme.colors.card_bg,
              color: theme.colors.card_text,
            }}
          >
            {item.image  && (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover rounded-lg mb-2"
              />
            )}
            <h3 className="font-semibold text-lg">{item.title}</h3>
            {item.subtitle && (
              <p className="text-sm opacity-80">{item.subtitle}</p>
            )}

          </div>
        );
        
      case "cards":
        return (
          <div
            key={index}
            className="rounded-xl overflow-hidden shadow hover:shadow-lg transition"
            style={{
              backgroundColor: theme.colors.bg,
              color: theme.colors.card_text,
            }}
          >
            {item.image && (
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-5">
              <h3
                className="font-semibold text-lg mb-2"
                style={{
                  fontFamily: theme.font.heading,
                  color: theme.colors.primary,
                }}
              >
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="text-sm opacity-80 mb-1">{item.subtitle}</p>
              )}
              {item.description && (
                <p className="text-sm opacity-90 leading-relaxed">
                  {item.description}
                </p>
              )}
              {item.content && (
                <p className="text-sm opacity-90 leading-relaxed">
                  {item.content}
                </p>
              )}
            </div>
          </div>
        );


      default:
        return (
          <div
            key={index}
            className="p-4 rounded-xl border"
            style={{
              backgroundColor: theme.colors.section_bg_alt,
              borderColor: theme.colors.secondary,
            }}
          >
            <h3 className="font-semibold">{item.title}</h3>
            {showDate && item.date && (
              <p className="text-sm opacity-70">{item.date}</p>
            )}
            {item.content && <p className="mt-1">{item.content}</p>}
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

      <div
        className={
          layout === "timeline" || layout === "agenda"
            ? "space-y-6"
            : layout === "cards"
            ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            : layout === "organisasi" || layout === "teacher"
            ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            : layout === "testimonial"
            ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            : "space-y-4"
        }
      >


        {data.map(renderItem)}
      </div>

    </section>
  );
}