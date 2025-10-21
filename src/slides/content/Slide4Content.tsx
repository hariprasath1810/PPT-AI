// src/slides/content/Slide4Content.tsx
import React from "react";
import { motion } from "framer-motion";
import { s4 } from "../styles/style4.bundle";

export default function Slide4Content() {
  return (
    <div style={s4.container}>
      <motion.div
        style={s4.shell}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <h2 style={s4.title}>
          <span style={s4.highlight}>Build with AI:</span> Rapid Build is accelerating idea to execution
        </h2>

        {/* Rapid Build */}
        <div style={s4.blockBlue}>
          <h3 style={s4.h2}>Rapid Build</h3>
          <p>
            From abstract idea to value delivery in under <strong>8–12 weeks</strong>. Fast, safe, and
            business-ready, with clear next steps.
          </p>
        </div>

        {/* Decide with a Demo */}
        <div style={s4.block}>
          <h3 style={s4.h2}>Decide with a Demo, not a Deck</h3>
          <p>
            <strong>Right-to-Left approach:</strong> Intake goals, frame success metrics, build prototypes,
            validate iteratively, and deliver outcomes in production within the quarter.
          </p>
        </div>

        {/* Lean squads */}
        <div style={s4.block}>
          <h3 style={s4.h2}>Lean squads of AI-Native Trainees + Creative Generalists</h3>
          <p>(AI | Design | Domain)</p>
        </div>

        {/* Results */}
        <div style={s4.grid3}>
          <div style={s4.resultCard}>
            <h4 style={{ fontWeight: 700 }}>Clarios</h4>
            <p style={{ marginTop: 4 }}>
              Reduced battery defect rejections by up to 70%, delivering outcomes in a 14-week timeline from
              ideation to production.
            </p>
            <p style={{ fontWeight: 700, marginTop: 8 }}>$ 135 K</p>
          </div>

          <div style={s4.resultCard}>
            <h4 style={{ fontWeight: 700 }}>Macy’s</h4>
            <p style={{ marginTop: 4 }}>
              Agentic Supplier Invoice Processing exception handling reduced cycle time from 2 days to 5 minutes.
            </p>
            <p style={{ fontWeight: 700, marginTop: 8 }}>$ 100 K</p>
          </div>

          <div style={s4.resultCard}>
            <h4 style={{ fontWeight: 700 }}>AmTrust</h4>
            <p style={{ marginTop: 4 }}>
              60% improvement in fraud detection and 7× higher special investigation unit hit rate.
            </p>
            <p style={{ fontWeight: 700, marginTop: 8 }}>$ 250 K</p>
          </div>
        </div>

        {/* Bottom Logos */}
        <div style={s4.logoRow}>
          {["GPC", "Michaels", "Aviva", "Investec", "NatWest"].map((name) => (
            <div key={name} style={s4.logo}>
              {name}
            </div>
          ))}
        </div>

        {/* Failsafe: hide any RF handles if wrapped inside a flow */}
        <style>{`.react-flow__handle{display:none !important}`}</style>
      </motion.div>
    </div>
  );
}
