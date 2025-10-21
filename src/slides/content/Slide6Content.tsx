// src/slides/content/Slide6Content.tsx
import React from "react";
import { s6 } from "../styles/style6.bundle";

export default function Slide6Content() {
  return (
    <div style={s6.container}>
      <div style={s6.shell}>
        {/* Title */}
        <h2 style={s6.title}>Our approach is resonating with customers</h2>

        {/* Testimonial */}
        <div style={s6.body}>
          <p>
            In a world where AI hype does not translate to reality, <strong>TCS</strong> has demonstrated the
            rare ability to take GPC’s business problems and build AI solutions that are now delivering
            measurable value.
          </p>

          <p>
            The Invoice processing AI solution is delivering <strong>95% accuracy</strong>. And in my visit to
            India, I realized how TCS is able to do this — AI’s path to value is about applying tribal and
            contextual knowledge of my processes and IT systems to build AI agents.
          </p>

          <p>
            The scale of TCS’ internal cultural transformation with the world’s largest hackathon, and its
            ability to use that experience to help customers realize the true transformative potential of AI
            using <strong>Rapid Build</strong> and <strong>Vibe Coding</strong> has taught me that AI cannot
            just be a set of tools we roll out to technical users, but a comprehensive transformation in ways
            of working.
          </p>

          <p>TCS demonstrated how they will do this for us at scale.</p>
        </div>

        {/* Signature */}
        <div style={s6.signature}>
          <div style={s6.sigName}>Naveen Krishna</div>
          <div style={s6.sigTitle}>SVP &amp; CIO, Genuine Parts Company</div>
        </div>

        {/* Failsafe: hide any RF handles if this sits inside a flow wrapper */}
        <style>{`.react-flow__handle{display:none !important}`}</style>
      </div>
    </div>
  );
}
