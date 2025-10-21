// src/slides/styles/style4.bundle.tsx
import React from "react";

export const s4 = {
  tokens: {
    blue: "#4E84C4",
    blueLight: "#EAF3FF",
    blueBorder: "#D7E6F8",
    text: "#1f2937",
    border: "#e5e7eb",
    bg: "#ffffff",
    font: "'Nunito Sans', sans-serif",
  },

  container: {
    height: "100vh",
    background: "#ffffff",
    fontFamily: "'Nunito Sans', sans-serif",
    color: "#1f2937",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "24px",
  } as React.CSSProperties,

  shell: {
    width: "min(1100px, 95vw)",
    borderRadius: 16,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "24px",
  } as React.CSSProperties,

  title: {
    fontSize: "1.75rem",
    fontWeight: 700,
    marginBottom: 16,
  },

  highlight: {
    color: "#4E84C4",
    fontStyle: "italic",
  } as React.CSSProperties,

  block: {
    borderRadius: 16,
    border: "1px solid #e5e7eb",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    padding: "16px",
    marginBottom: 12,
    background: "#fff",
  } as React.CSSProperties,

  blockBlue: {
    borderRadius: 16,
    border: "1px solid #D7E6F8",
    background: "#EAF3FF",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    padding: "16px",
    marginBottom: 12,
  } as React.CSSProperties,

  h2: {
    fontSize: "1.25rem",
    fontWeight: 700,
    color: "#4E84C4",
    marginBottom: 8,
  },

  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
    marginTop: 16,
  } as React.CSSProperties,

  resultCard: {
    borderRadius: 14,
    border: "1px solid #e5e7eb",
    background: "#fff",
    padding: "14px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  } as React.CSSProperties,

  logoRow: {
    display: "flex",
    flexWrap: "wrap" as const,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    marginTop: 20,
    opacity: 0.85,
  },

  logo: {
    fontSize: "0.95rem",
    fontWeight: 600,
  },
};
