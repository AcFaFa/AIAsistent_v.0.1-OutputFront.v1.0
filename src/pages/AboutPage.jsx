import React from "react";
import Container from "../components/Container";


// 🔥 dynamic import berdasarkan components

import HeaderSection from "../components/HeaderSection";
import ListSection from "../components/ListSection";
import CTASection from "../components/CTASection";


// 🔥 dynamic mapping

const componentMap = {
  HeaderSection,
  ListSection,
  CTASection,
  
};

export default function AboutPage({ resource, theme }) {
  if (!theme) return null;

  // 🔥 sekarang dari Python: components = ["HeroSection", ...]
  const raw_components = ["HeaderSection", "ListSection", "ListSection", "ListSection", "CTASection"];

  // remove duplicate (order tetap)
  const components = [...new Set(raw_components)];

  return (
    <div style={{ fontFamily: theme.font.base, color: theme.colors.text }}>
      {components.map((componentName, index) => {
        const Component = componentMap[componentName];

        if (!Component) {
          console.warn("Component not found:", componentName);
          return null;
        }

        const data = resource?.[componentName];
        if (!data) return null;

        return (
          <section
            key={index}
            style={{
              backgroundColor: theme.colors.bg,
              padding: `${theme.page?.spacing || "4rem"} 0`,
            }}
          >
            <Container theme={theme}>
              <Component config={data} theme={theme} />
            </Container>
          </section>
        );
      })}
    </div>
  );
}