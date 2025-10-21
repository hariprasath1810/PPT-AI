// src/slides/content/Slide10Content.tsx
import React from "react";
import { Slide10Container, s10v2 } from "../styles/style10.bundle";

export default function Slide10Content() {
  return (
    <Slide10Container>
      {/* Header + Duration badge */}
      <div style={s10v2.headerRow}>
        <h2 style={s10v2.h2}>Impromptu AI Innovation Day with GPC</h2>
        <span style={s10v2.duration}>Within 8 Hours</span>
      </div>

      {/* Main text sections */}
      <div style={s10v2.section}>
        <h3 style={s10v2.h3}>Build Context</h3>
        <p style={s10v2.p}>
          Using AI Deep Research, understand customer context, needs, &amp; existing initiatives.
        </p>

        <h3 style={s10v2.h3}>Plan &amp; Define</h3>
        <p style={s10v2.p}>
          Relevant challenge cards (7), of which 3 were selected by the customer for build.
        </p>

        <h3 style={s10v2.h3}>Explain</h3>
        <p style={s10v2.p}>How TCS does AI immersion at scale.</p>

        <h3 style={s10v2.h3}>Vibe Build with Execs</h3>
        <p style={s10v2.p}>Assisted by 22-year-old rapid build mentors.</p>
      </div>

      {/* Challenges */}
      <div style={s10v2.challengesRow}>
        <div style={s10v2.challengeCard}>
          <h4 style={s10v2.h4}>Challenge 01</h4>
          <p style={s10v2.challengeText}>Counterperson / DIY Fitment Co-pilot</p>
        </div>
        <div style={s10v2.challengeCard}>
          <h4 style={s10v2.h4}>Challenge 02</h4>
          <p style={s10v2.challengeText}>Returns Triage &amp; Warranty Abuse</p>
        </div>
        <div style={s10v2.challengeCard}>
          <h4 style={s10v2.h4}>Challenge 03</h4>
          <p style={s10v2.challengeText}>Demand Forecasting &amp; Replenishment</p>
        </div>
      </div>

      {/* Footer */}
      <div style={s10v2.footer}>
        <div style={s10v2.footerLeft}>
          {/* TODO: replace `GPC_logo_url` with an actual asset path or import */}
          <img src="GPC_logo_url" alt="GPC Logo" style={s10v2.logo} />
        </div>
        {/* <div style={s10v2.footerRight}>Powered by ChatGPT</div> */}
      </div>

      {/* Failsafe: hide any React Flow handles if this sits inside a flow wrapper */}
      <style>{`.react-flow__handle{display:none !important}`}</style>
    </Slide10Container>
  );
}
