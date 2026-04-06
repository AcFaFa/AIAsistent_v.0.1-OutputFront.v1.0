import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


export default function PageRenderer({ pageKey, pageConfig, resourceConfig, theme }) {

  console.log("pageKey:", pageKey);
  console.log("pageConfig:", pageConfig);

  if (!pageConfig) {
    return <div>No page config</div>;
  }

  // 🔥 ambil config sesuai page
  const config = pageConfig[pageKey];

  if (!config) {
    return <div>Page config not found: {pageKey}</div>;
  }
 
  // dynamic import
  const pages = import.meta.glob("../../pages/*.jsx");

  const fileName =
    pageKey.charAt(0).toUpperCase() + pageKey.slice(1) + "Page.jsx";

  const match = Object.keys(pages).find((p) =>
    p.endsWith(fileName)
  );

  if (!match) {
    return <div>Page component not found: {fileName}</div>;
  }
console.log("Available pages:", Object.keys(pages));
console.log("Looking for:", fileName);
console.log("Matched:", match);
  // const Component = React.lazy(pages[match]);
  const Component = React.lazy(() => pages[match]());
  return (
    <React.Suspense fallback={<div>Loading {pageKey}...</div>}>
      <Component
        config={config}                 // ✅ per page config
        resource={resourceConfig}
        theme={theme}
      />
    </React.Suspense>
  );
}