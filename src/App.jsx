import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PageRenderer from "./config/renderer/PageRenderer";
import { loadYaml } from "./config/utils/loadYaml";
import { ThemeProvider } from "./config/context/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./index.css";

export default function App() {
  const [pageConfig, setPageConfig] = useState(null);
  const [resourceConfig, setResourceConfig] = useState(null);
  const [themeConfig, setThemeConfig] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    Promise.all([
      loadYaml("/config/pages/nexode-page.yaml"),
      loadYaml("/config/resources/nexode-resource.yaml"),
      loadYaml("/config/theme/nexode-theme.yaml"),
    ])
      .then(([page, resource, theme]) => {
        console.log("PAGE:", page);
        console.log("RESOURCE:", resource);
        console.log("THEME:", theme);
        setPageConfig(page);
        setResourceConfig(resource);
        setThemeConfig(theme);
      })
      .catch((e) => {
        console.error("Failed loading configs:", e);
        setErr(e.message || String(e));
      });
  }, []);

  if (err) return <div>Error loading config: {err}</div>;
  if (!pageConfig || !resourceConfig || !themeConfig)
  return (
    <div
      className="flex items-center justify-center min-h-screen"
      style={{ fontSize: "3rem", fontWeight: "bold", textTransform: "uppercase" }}
    >
      LOADING...
    </div>
  );

  const navLinks = pageConfig?.page?.navLinks || [];
  const theme = themeConfig.theme;

  return (
    <Router>
      <ThemeProvider theme={theme}>
        <div className="flex flex-col min-h-screen w-full">
          <Navbar links={navLinks} theme={theme} />
          <main className="flex-grow w-full pt-20">
            <Routes>
              {Object.keys(pageConfig.page.pages).map((pageKey) => {
                const path =
                  navLinks.find((n) => n.type.toLowerCase() === pageKey.toLowerCase())
                    ?.path || "/";

                return (
                  <Route
                    key={pageKey}
                    path={path}
                    element={
                      <PageRenderer
                        pageKey={pageKey} // 🔥 penting
                        pageConfig={pageConfig.page.pages}
                        resourceConfig={resourceConfig}
                        theme={theme}
                      />
                    }
                  />
                );
              })}

              <Route path="*" element={<div>Page not found</div>} />
            </Routes>
          </main>
          <Footer theme={theme} />
        </div>
      </ThemeProvider>
    </Router>
  );
}