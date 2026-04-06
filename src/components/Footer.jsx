import React, { useEffect, useState } from "react";

export default function Footer({ theme }) {
  if (!theme) return null;

  const [mode, setMode] = useState("desktop");

  const breakpoints = theme.breakpoints;

  // Detect mode (mobile / tablet / desktop / screen)
  const handleResize = () => {
    const width = window.innerWidth;

    if (width <= breakpoints.mobile) setMode("mobile");
    else if (width <= breakpoints.tablet) setMode("tablet");
    else if (width <= breakpoints.desktop) setMode("desktop");
    else setMode("screen");
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const config = theme.footer[mode];

  return (
    <footer
      style={{
        backgroundColor: theme.colors.footer_bg,
        color: theme.colors.footer_text,
        fontFamily: theme.font.footer,
        paddingTop: config.padding_y,
        paddingBottom: config.padding_y,
        paddingLeft: config.padding_x,
        paddingRight: config.padding_x,
      }}
      className="w-full border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* BAGIAN ATAS */}
        <div
          className="flex flex-col md:flex-row justify-between items-center"
          style={{ gap: config.gap }}
        >
          <div
            className="font-semibold tracking-wide"
            style={{ fontSize: config.brand_font_size }}
          >
            MyWebsite
          </div>

          {config.show_menu && (
            <ul
              className="flex opacity-80"
              style={{ gap: config.gap }}
            >
              <li
                className="hover:opacity-100 transition-opacity cursor-pointer"
                style={{ fontSize: config.link_font_size }}
              >
                <a href="/">Home</a>
              </li>

              <li
                className="hover:opacity-100 transition-opacity cursor-pointer"
                style={{ fontSize: config.link_font_size }}
              >
                <a href="/about">About</a>
              </li>

              <li
                className="hover:opacity-100 transition-opacity cursor-pointer"
                style={{ fontSize: config.link_font_size }}
              >
                <a href="contact">Contact</a>
              </li>
            </ul>
          )}
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/10 my-6"></div>

        {/* BAGIAN BAWAH */}
        <div
          className="flex flex-col md:flex-row justify-between items-center text-sm opacity-70"
          style={{ gap: config.gap }}
        >
          <p>© 2025 MyWebsite. All rights reserved.</p>

          <p className="flex items-center gap-1">
            Designed & built with <span className="animate-pulse">❤️</span>
          </p>
        </div>
      </div>
    </footer>
  );
}