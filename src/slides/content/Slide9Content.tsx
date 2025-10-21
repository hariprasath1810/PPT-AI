// src/slides/content/Slide9Content.tsx
import React from "react";
import {
  Slide9Container,
  SlideHeader,
  SectionBox,
  SectionTitle,
  SectionText,
  HighlightText,
  ClientOutcomeBox,
  ClientItem,
  ClientName,
  ClientResult,
  ClientValue,
  SubSection,
  SubSectionText,
  Row,
} from "../styles/style9.bundle";

export default function Slide9Content() {
  return (
    <Slide9Container>
      <SlideHeader>
        Build with AI: <HighlightText>Rapid Build</HighlightText> is accelerating idea to execution
      </SlideHeader>

      <Row>
        <SectionBox>
          <SectionTitle>Rapid Build</SectionTitle>
          <SectionText>
            From abstract idea to value delivery in under <strong>8–12 weeks.</strong> Fast, safe, and
            business-ready, with clear next steps.
          </SectionText>
        </SectionBox>

        <SectionBox>
          <SectionTitle>Decide with a Demo, not a Deck</SectionTitle>
          <SectionText>
            <HighlightText>Right to Left approach:</HighlightText> Intake goals, frame success metrics, build
            prototypes, validate iteratively, and deliver outcomes in production within the quarter.
          </SectionText>
        </SectionBox>

        <SectionBox>
          <SectionTitle>Lean Squads</SectionTitle>
          <SectionText>
            <strong>AI-Native Trainees + Creative Generalists</strong> (AI | Design | Domain)
          </SectionText>
        </SectionBox>
      </Row>

      <SubSection>
        <SubSectionText>Selected Outcomes:</SubSectionText>

        <ClientOutcomeBox>
          <ClientItem>
            <ClientName>Clarios</ClientName>
            <ClientResult>
              Reduced battery defect rejections by up to <strong>70%</strong>, delivering outcomes in a{" "}
              <strong>14-week</strong> timeline from ideation to production.
            </ClientResult>
            <ClientValue>$135K</ClientValue>
          </ClientItem>

          <ClientItem>
            <ClientName>Macy’s</ClientName>
            <ClientResult>
              Agentic Supplier Invoice Processing Exception handling reduced cycle time from{" "}
              <strong>2 days to 5 minutes</strong>.
            </ClientResult>
            <ClientValue>$100K</ClientValue>
          </ClientItem>

          <ClientItem>
            <ClientName>AmTrust</ClientName>
            <ClientResult>
              <strong>60%</strong> improvement in fraud detection and <strong>7x</strong> higher special
              investigation unit hit rate.
            </ClientResult>
            <ClientValue>$250K</ClientValue>
          </ClientItem>
        </ClientOutcomeBox>
      </SubSection>

      {/* Failsafe: hide any RF handles if this sits inside a flow wrapper */}
      <style>{`.react-flow__handle{display:none !important}`}</style>
    </Slide9Container>
  );
}
