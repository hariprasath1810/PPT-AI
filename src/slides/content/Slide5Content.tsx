// src/slides/content/Slide5Content.tsx
import React from "react";
import { s5 } from "../styles/style5.bundle";

export default function Slide5Content() {
  return (
    <div style={s5.container}>
      <div style={s5.shell}>
        {/* Title */}
        <h2 style={s5.title}>
          <span style={s5.accent}>Sainsbury’s</span> AI Innovation Day
        </h2>

        {/* Key Points */}
        <ul style={s5.list}>
          <li>
            <strong>What Good Looks Like:</strong> Demonstrate what the best were doing with demos and
            case studies in other industries and geographies.
          </li>

          <li>
            <strong>AI-Assisted Brainstorming:</strong> Turn business &amp; IT problem statements into AI apps
            and prioritize them based on impact and risk/complexity using human experts + AI agents.
          </li>

          <li>
            <strong>Agentic Program Planning:</strong> Demonstrate how the use cases can be analyzed and split
            into multiple agent build sprints using AI tooling to focus on <strong>8–12 week</strong> value
            delivery.
          </li>

          <li>
            <strong>Shock &amp; Awe:</strong> While finalizing the 5 rapid builds at the close of the day, we
            surprised them by showing working versions of all 5 built during that day by the Rapid Build team in
            India.
          </li>
        </ul>

        {/* Quote */}
        <div style={s5.quote}>
          “We have seen 5 vendors pitch AI to us and TCS is the best by some distance!”
        </div>

        {/* Footer note */}
        <div style={s5.subTitle}>What Sainsbury learnt from how TCS is transforming internally:</div>
        <ul style={s5.miniList}>
          <li>Enabling AI Infrastructure at Scale (AVDs + Open access)</li>
          <li>Rapid Build as a Culture Change (TCS AI Hackathon | AI Fridays)</li>
        </ul>

        {/* hard-kill any RF handles if this sits inside a flow container somewhere */}
        <style>{`.react-flow__handle{display:none !important}`}</style>
      </div>
    </div>
  );
}
