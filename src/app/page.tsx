import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/Reveal";
import HomeHero from "@/components/HomeHero";
import HomeHeroReport from "@/components/HomeHeroReport";
import RolePreview from "@/components/RolePreview";
import { BuyerReport, PilotInvitation, ProductIntro, SensorQuestions } from "@/components/showcase/HomeSections";
import StoryHero from "@/components/story/StoryHero";
import AirOrFish from "@/components/story/AirOrFish";
import ThreeQuestions from "@/components/story/ThreeQuestions";
import Report from "@/components/story/Report";
import LateReadings from "@/components/story/LateReadings";
import Trust from "@/components/story/Trust";
import Closing from "@/components/story/Closing";
import { INSIDE_DELIVERY, STORY } from "@/lib/features";
import { perspectives } from "@/lib/content/home";
import { HOME, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(HOME);

export default function Home() {
  return STORY ? <StoryHome /> : <EarlierHome />;
}

/** One questioned delivery, in five scenes. */
function StoryHome() {
  return (
    <>
      <StoryHero />
      <AirOrFish />
      <ThreeQuestions />
      <Report />
      <LateReadings />
      <Trust />
      <Closing />
    </>
  );
}

/** Home before the redesign, for the switch in src/lib/features.ts. */
function EarlierHome() {
  return (
    <>
      {INSIDE_DELIVERY ? <HomeHero /> : <HomeHeroReport />}
      <ProductIntro />
      <SensorQuestions />
      <BuyerReport />

      {/* One delivery, three views: the demo's own cards, linking in */}
      <section aria-labelledby="perspectives-heading" className="bg-paper-deep">
        <Container className="section-spacious">
          <Reveal className="max-w-3xl">
            <Eyebrow>{perspectives.eyebrow}</Eyebrow>
            <h2 id="perspectives-heading" className="mt-4 font-display text-h2 text-ink">
              {perspectives.headline}
            </h2>
            <p className="mt-4 text-body-lg text-ink/75">{perspectives.sub}</p>
          </Reveal>
          <RolePreview />
        </Container>
      </section>

      <PilotInvitation />
    </>
  );
}
