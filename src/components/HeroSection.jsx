import React, { useState, useEffect } from "react";

export default function HeroSection({ config, theme }) {
  // heroSection:
  // layout: slider   # single | slider | video | split | centered | minimal | auto
  // interval: 4000
  // height: 70vh
  // overlay: true
  // align: center  # left | center | right
  // cta:
  //   label: "Mulai Sekarang"
  //   link: "/register"
  // items:
  //   - title: "Scale Your Business"
  //     description: "Enterprise Ready"
  //     image: "/hero.jpg"
  //     #video: "/video/hero.mp4"
  //     #poster: "/img/poster.jpg"

  if (!config || !config.items?.length) return null;

  const {
    layout = "auto",
    items,
    interval,
    height = "60vh",
    overlay = true,
    align = "left",
    cta,
  } = config;

  /* ---------------- AUTO layout RESOLVER ---------------- */
  const resolvedLayout =
    layout === "auto"
      ? items.length > 1
        ? "slider"
        : items[0].video
        ? "video"
        : "single"
      : layout;

  const isSlider = resolvedLayout === "slider";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!isSlider) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      interval
    );
    return () => clearInterval(timer);
  }, [isSlider, items.length, interval]);

  const item = isSlider ? items[index] : items[0];

  /* ---------------- MEDIA ---------------- */
  const Media = () => {
    if (item.video) {
      return (
        <video
          src={item.video}
          poster={item.poster}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      );
    }
    return (
      <img
        src={item.image}
        alt={item.title || "Hero"}
        className="w-full h-full object-cover"
      />
    );
  };

  /* ---------------- CONTENT ---------------- */
  const Content = ({ center = false }) => (
    <div
      className={`max-w-xl ${
        center ? "text-center mx-auto" : ""
      }`}
    >
      {item.title && (
        <h1
          className="text-3xl md:text-4xl font-bold mb-2"
          style={{
            color: theme.colors.primary,
            fontFamily: theme.font.heading,
          }}
        >
          {item.title}
        </h1>
      )}
      {item.description && (
        <p className="mb-4" style={{ color: theme.colors.text }}>
          {item.description}
        </p>
      )}
      {cta && (
        <a
          href={cta.link}
          className="inline-block px-6 py-3 rounded-lg font-semibold"
          style={{
            backgroundColor: theme.colors.primary,
            color: theme.colors.bg,
          }}
        >
          {cta.label}
        </a>
      )}
    </div>
  );

  /* ---------------- layout RENDERERS ---------------- */

  const renderSingle = () => (
    <>
      <Media />
      {overlay && <div className="absolute inset-0 bg-black/50" />}
      <div className="absolute inset-0 flex items-end p-8">
        <Content />
      </div>
    </>
  );

  const renderCentered = () => (
    <>
      <Media />
      {overlay && <div className="absolute inset-0 bg-black/60" />}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <Content center />
      </div>
    </>
  );

  const renderSplit = () => (
    <div className="grid md:grid-cols-2 h-full">
      <div
        className="flex items-center p-10"
        style={{ backgroundColor: theme.colors.navbar_bg }}
      >
        <Content />
      </div>

      <div className="relative">
        <Media />
        {overlay && <div className="absolute inset-0 bg-black/30" />}
      </div>
    </div>
  );



  const renderMinimal = () => (
    <>
      <Media /> 
      {/* overlay soft biar teks kebaca */}
      {overlay && <div className="absolute inset-0 bg-black/30" />}

      <div
        className={`absolute inset-0 flex items-center p-10 ${
          align === "center"
            ? "justify-center text-center"
            : align === "right"
            ? "justify-end text-right"
            : "justify-start text-left"
        }`}
      >
        <Content center={align === "center"} />
      </div>
    </>
  );


  const renderSlider = () => (
    <>
      <Media />
      {overlay && <div className="absolute inset-0 bg-black/50" />}
      <div className="absolute inset-0 flex items-end p-8">
        <Content />
      </div>

      {/* Controls */}
      <button
        onClick={() =>
          setIndex((i) => (i - 1 + items.length) % items.length)
        }
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white"
      >
        ◀
      </button>
      <button
        onClick={() =>
          setIndex((i) => (i + 1) % items.length)
        }
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white"
      >
        ▶
      </button>
    </>
  );

  /* ---------------- MAIN SWITCH ---------------- */
  const renderByLayout = () => {
    switch (resolvedLayout) {
      case "slider":
        return renderSlider();
      case "centered":
        return renderCentered();
      case "split":
        return renderSplit();
      case "minimal":
        return renderMinimal();
      case "video":
      case "single":
      default:
        return renderSingle();
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden rounded-xl shadow"
      style={{ height }}
    >
      {renderByLayout()}
    </section>
  );
}