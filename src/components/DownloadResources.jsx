import React from "react";

export default function DownloadResources({ resources, theme }) {
  // download_resources:
  // title: "Download"        
  // layout: list              # list | cards | grouped
  // showCategory: false      
  // items:                    
  //   - title: "Company Profile PDF"  
  //     link: "/files/profile.pdf"    
  //     category: "Company"          

  if (!theme || !resources?.items?.length) return null;

  const {
    title,
    layout, 
    showCategory ,
    items,
  } = resources;

  /* ---------------- RENDER ITEM ---------------- */
  const renderItem = (item, index) => (
    <a
      key={index}
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-4 rounded-lg transition hover:opacity-90"
      style={{
        backgroundColor: theme.colors.card_bg,
        color: theme.colors.text,
      }}
    >
      <div>
        <p className="font-semibold">{item.title}</p>
        {showCategory && item.category && (
          <p className="text-sm opacity-70">{item.category}</p>
        )}
      </div>

      <span
        className="text-sm font-semibold"
        style={{ color: theme.colors.primary }}
      >
        Download
      </span>
    </a>
  );

  /* ---------------- LAYOUT ---------------- */
  const renderLayout = () => {
    switch (layout) {
      case "cards":
        return (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-xl shadow"
                style={{
                  backgroundColor: theme.colors.card_bg,
                  color: theme.colors.text,
                }}
              >
                <h4 className="font-semibold mb-2">{item.title}</h4>
                {item.category && (
                  <p className="text-sm opacity-70 mb-4">
                    {item.category}
                  </p>
                )}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 rounded font-semibold"
                  style={{
                    backgroundColor: theme.colors.primary,
                    color: theme.colors.button_text,
                  }}
                >
                  Download
                </a>
              </div>
            ))}
          </div>
        );

      case "grouped":
        const grouped = items.reduce((acc, item) => {
          acc[item.category || "Lainnya"] =
            acc[item.category || "Lainnya"] || [];
          acc[item.category || "Lainnya"].push(item);
          return acc;
        }, {});

        return (
          <div className="space-y-8">
            {Object.entries(grouped).map(([category, files]) => (
              <div key={category}>
                <h4 className="font-semibold mb-4">{category}</h4>
                <div className="space-y-3">
                  {files.map(renderItem)}
                </div>
              </div>
            ))}
          </div>
        );

      case "list":
        return (
          <div className="space-y-4">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 rounded-lg shadow"
                style={{
                  backgroundColor: theme.colors.card_bg,
                  color: theme.colors.text,
                }}
              >
                <div className="flex items-start gap-3">
                  {item.icon && <span className="text-xl">{item.icon}</span>}

                  <div>
                    <h4 className="font-semibold">{item.title}</h4>

                    {item.description && (
                      <p className="text-sm opacity-70">
                        {item.description}
                      </p>
                    )}

                    {item.value && (
                      <p className="text-sm opacity-80">{item.value}</p>
                    )}
                  </div>
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded font-semibold"
                    style={{
                      backgroundColor: theme.colors.primary,
                      color: theme.colors.button_text,
                    }}
                  >
                    Buka
                  </a>
                )}
              </div>
            ))}
          </div>
        );

      default:
        // fallback kalau layout tidak dikenali
        return (
          <div className="space-y-4">
            {items.map((item, i) => renderItem(item, i))}
          </div>
        );

    }
  };

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        {title && (
          <h2
            className="text-2xl font-bold mb-8"
            style={{
              color: theme.colors.primary,
              fontFamily: theme.font.heading,
            }}
          >
            {title}
          </h2>
        )}

        {renderLayout()}
      </div>
    </section>
  );
}