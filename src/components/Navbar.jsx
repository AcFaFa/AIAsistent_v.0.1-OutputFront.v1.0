import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar({ links, theme }) {
  const [open, setOpen] = useState(false); // state untuk hamburger dropdown
  const [mode, setMode] = useState("desktop"); // state untuk responsive mode

  if (!theme) return null;
  const breakpoints = theme.breakpoints;

  // Fungsi untuk deteksi mode berdasarkan lebar layar
  const handleResize = () => {
    const width = window.innerWidth;
    // console.log("Anjing NGENTTOOTTTTT: ", width)
    if (width <= breakpoints.mobile) setMode("mobile");
    else if (width <= breakpoints.tablet) setMode("tablet");
    else if (width <= breakpoints.desktop) setMode("desktop");
    else setMode("screen");
  };

  useEffect(() => {
    handleResize(); // set mode awal
    window.addEventListener("resize", handleResize); // update mode saat resize
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const config = theme.navbar[mode];

  // Tentukan menu yang tampil inline & di dropdown
  let visibleLinks = links;
  let hiddenLinks = [];

  const maxVisible = mode === "screen" ? 8 : mode === "desktop" ? 5 : mode === "tablet" ? 3 : 0;
  if (links.length > maxVisible) {
    visibleLinks = links.slice(0, maxVisible);
    hiddenLinks = links.slice(maxVisible);
  }

  // Close dropdown kalau klik di luar
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest("#navbar-dropdown") &&
        !e.target.closest("#navbar-hamburger")
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <nav
      style={{
        backgroundColor: theme.colors.navbar_bg,
        color: theme.colors.navbar_text,
        fontFamily: theme.font.navbar,
        paddingTop: config.padding_y,
        paddingBottom: config.padding_y,
        position: "fixed",            // ⬅⬅ TETAP DI ATAS
        top: 0,                        // ⬅⬅ POSISI ATAS
        left: 0,
        width: "100%",                 // ⬅⬅ FULL WIDTH
        zIndex: 9999,                   // ⬅⬅ BIAR DI ATAS SEMUA KONTEN
      }}
      className="w-full shadow-md relative"
    >
      <div
        className="mx-auto flex items-center justify-between px-6"
        style={{ maxWidth: theme.page.max_width }}
      >
        {/* Logo */}
        <div 
          className="font-bold px-6"
          style={{ fontSize: config.logo_font_size, color: theme.colors.navbar_text }}
        >
          MyWebsite
        </div>

        {/* Menu Inline */}
        {visibleLinks.length > 0 && (
          <ul className="flex gap-6 items-center">
            {visibleLinks.map(({ path, label }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  style={{ color: theme.colors.navbar_text, fontSize: config.link_font_size }}
                  className={({ isActive }) =>
                    `hover:opacity-80 transition-opacity block ${
                      isActive ? "font-bold underline" : ""
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}

        {/* Hamburger button */}
        {(mode === "mobile" || hiddenLinks.length > 0) && (
          <button
            id="navbar-hamburger"
            onClick={() => setOpen(!open)}
            className="text-xl z-50 px-6"
            style={{ color: theme.colors.navbar_text }}
          >
            ☰
          </button>
        )}
      </div>

      {/* Dropdown Hamburger */}
      {(mode === "mobile" || hiddenLinks.length > 0) && open && (
        <ul
          id="navbar-dropdown"
          className="absolute top-full left-0 w-full bg-[#222] flex flex-col z-50 overflow-hidden transition-all duration-300"
        >
          {hiddenLinks.map(({ path, label }) => (
            <li key={path} className="px-4 py-2 text-center border-b border-[#333]">
              <NavLink
                to={path}
                style={{ color: theme.colors.navbar_text, fontSize: config.link_font_size }}
                className={({ isActive }) =>
                  `hover:opacity-80 transition-opacity block ${
                    isActive ? "font-bold underline" : ""
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}