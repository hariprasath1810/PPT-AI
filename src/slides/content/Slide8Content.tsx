// src/slides/content/Slide8Content.tsx
import React from "react";
import {
  Slide8Container,
  SlideHeader,
  SlideSubText,
  BulletList,
  BulletItem,
  SectionTitle,
  OutcomeText,
  NextStepsText,
  EngagementTitle,
  BlueBox,
} from "../styles/style8.bundle";

export default function Slide8Content() {
  return (
    <Slide8Container>
      {/* Main Header */}
      <SlideHeader>AI Innovation Day with Southern California Edison</SlideHeader>

      <SlideSubText>
        Held on <strong>September 29th</strong> in Los Angeles with the entire executive leadership of SCE (
        <strong>CEO + CEO Directs</strong>) participating
      </SlideSubText>

      {/* What We Did */}
      <SectionTitle>What we did:</SectionTitle>
      <BulletList>
        <BulletItem>Keynote</BulletItem>
        <BulletItem>Executive Vibe Brainstorming</BulletItem>
        <BulletItem>Rapid Build for SCE pain areas</BulletItem>
      </BulletList>

      {/* Outcome + Next Steps */}
      <OutcomeText>
        <strong>Outcome:</strong> 30-90-180 day plan for AI initiatives and Workforce talent transformation
      </OutcomeText>

      <NextStepsText>
        <strong>Next steps:</strong> Include defining opportunities and setting AI goals
      </NextStepsText>

      {/* New Section */}
      <EngagementTitle>CEO/COO engagement hooks</EngagementTitle>

      <BlueBox>What is TCS/Tata Group doing to transform itself?</BlueBox>

      {/* Hide any flow handles if needed */}
      <style>{`.react-flow__handle{display:none !important}`}</style>
    </Slide8Container>
  );
}
