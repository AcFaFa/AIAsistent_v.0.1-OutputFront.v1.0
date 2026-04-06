import React from "react";
import Container from "../components/Container";


// 🔥 dynamic import berdasarkan components

import HeroSection from "../components/HeroSection";
import ContactForm from "../components/ContactForm";
import MapSection from "../components/MapSection";
import CTASection from "../components/CTASection";


// 🔥 dynamic mapping

const componentMap = {
  HeroSection,
  ContactForm,
  MapSection,
  CTASection,
  
};

export default function ContactPage({ resource, theme }) {
  if (!theme) return null;

  // 🔥 sekarang dari Python: components = ["HeroSection", ...]
  const raw_components = ["HeroSection", "ContactForm", "MapSection", "CTASection"];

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