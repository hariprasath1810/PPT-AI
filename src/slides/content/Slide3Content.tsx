// src/slides/content/Slide3Content.tsx
import React from "react";
import { s3 } from "../styles/style3.bundle";

// Slide data (kept here so Slide3Content stays self-contained)
const slide3content = {
  title: "Innovate with AI: AI Innovation Days create impact!",
  sections: [
    {
      heading: "From Hype to Hands-On",
      text:
        "A fast-paced, practical program to cut through hype, surface real use cases, and build working demos with clear next steps.",
    },
    {
      heading: "Business + Tech, Together",
      text: "Cross-functional mix of business leaders and IT/data stakeholders.",
    },
    {
      heading: "Experience AI Innovation at",
      text:
        "Customer Locations – with AI Innovation Days\nPacePorts – around the globe\nIndia Delivery Centers – AI Experience Centers & Rapid Build Labs",
    },
  ],
  whatWeDo: [
    { heading: "AI in plain Language", text: "Demonstrating how AI democratizes knowledge work." },
    { heading: "Ideas That Matter", text: "Using AI to prioritize ideas – value × feasibility × fit × risk." },
    {
      heading: "Learn by Doing",
      text:
        "Lightning skills: brainstorming with AI, Deep Research, Advanced prompting, Multi-agent orchestration, Vibe Coding.",
    },
    { heading: "Prototype in a Day", text: "Challenge cards + Starter kits + Working UI + 90-sec pitch." },
    { heading: "From Demo to Decision", text: "Live scoring + commitment to Rapid Build sprints." },
  ],
};

export default function Slide3Content() {
  return (
    <div style={s3.container}>
      <div style={s3.shell}>
        {/* Title */}
        <h1 style={s3.title}>{slide3content.title}</h1>

        {/* Two-column layout */}
        <div style={s3.grid}>
          {/* Left: Sections */}
          <div>
            {slide3content.sections.map((section, idx) => (
              <div key={idx} style={s3.leftCard}>
                <div style={s3.leftHeading}>{section.heading}</div>
                <div style={s3.leftText}>{section.text}</div>
              </div>
            ))}
          </div>

          {/* Right: What we do */}
          <div>
            <div style={s3.rightHeader}>What we do</div>
            {slide3content.whatWeDo.map((item, idx) => (
              <div key={idx} style={s3.rightItem}>
                <div style={s3.rightHeading}>{item.heading}</div>
                <div style={s3.rightText}>{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* hard-kill any RF handles if this sits inside a flow wrapper elsewhere */}
      <style>{`.react-flow__handle{display:none !important}`}</style>
    </div>
  );
}
