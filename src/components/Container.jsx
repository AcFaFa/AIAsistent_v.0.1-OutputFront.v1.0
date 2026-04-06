import React from "react";

export default function Container({ children, theme }) {
  if (!theme?.page) return <>{children}</>;

  const { max_width, padding } = theme.page;

  return (
    <div
      style={{
        maxWidth: max_width,
        paddingLeft: padding,
        paddingRight: padding,
        margin: "0 auto",
        width: "100%",
      }}
    >
      {children}
    </div>
  );
}