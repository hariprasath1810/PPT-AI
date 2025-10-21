// src/slides/content/Slide7Content.tsx
import React from "react";
import {
  Slide7Container,
  SectionTitle,
  StagesRow,
  StageBox,
  StageTitle,
  StageText,
  ClientText,
  RapidBuildBox,
  RapidBuildText,
} from "../styles/style7.bundle";

export default function Slide7Content() {
  return (
    <Slide7Container>
      <SectionTitle>Scale with AI</SectionTitle>

      <StagesRow>
        <StageBox>
          <StageTitle>AI Lab</StageTitle>
          <StageText>
            Scale AI with <strong>Rapid Build Factory</strong>
          </StageText>
          <ClientText>Webster Bank</ClientText>
        </StageBox>

        <StageBox>
          <StageTitle>AI Office</StageTitle>
          <StageText>
            Safe and scaled adoption, AI-first culture, ROI-led program management &amp; governance
          </StageText>
          <ClientText>LBG | Erie Insurance</ClientText>
        </StageBox>

        <StageBox>
          <StageTitle>AI Platform</StageTitle>
          <StageText>
            Assess &amp; enable technology foundation for data, models &amp; agents from 3rd parties &amp; TCS solutions
          </StageText>
          <ClientText>Macy’s | Metlife</ClientText>
        </StageBox>
      </StagesRow>

      <RapidBuildBox>
        <RapidBuildText>
          Vibe Coding | Full-stack Junior Talent | Outcome-as-a-Service Model
        </RapidBuildText>
      </RapidBuildBox>

      {/* Failsafe: hide any RF handles if this sits inside a React Flow wrapper */}
      <style>{`.react-flow__handle{display:none !important}`}</style>
    </Slide7Container>
  );
}
