import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SimulatedBadge from "@/components/ui/SimulatedBadge";
import { LaptopFrame, PhoneFrame } from "@/components/ui/DeviceFrames";
import { appScreens } from "@/lib/content/solution";

/**
 * Real screenshots from a FARMILY development build, each with its lot ID, a
 * short caption and a "Simulated data" badge. They are other examples, kept
 * apart from the S2-DEMO story. Rows alternate sides on wide screens and stack
 * (text first) on narrow ones.
 */
export default function AppScreens() {
  return (
    <section aria-labelledby="app-screens-heading">
      <Container className="section-standard">
        <Reveal className="max-w-2xl">
          <h2
            id="app-screens-heading"
            className="font-display text-h2 text-ink"
          >
            {appScreens.headline}
          </h2>
          <p className="mt-4 text-body-lg text-ink/70">{appScreens.sub}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-16 md:mt-20 md:gap-24">
          {appScreens.items.map((item, i) => {
            const flip = i % 2 === 1;
            const isPhone = "phone" in item && item.phone;
            const screen = (
              <Image
                src={item.image}
                width={item.width}
                height={item.height}
                alt={item.alt}
                sizes={
                  isPhone
                    ? "16rem"
                    : "(min-width: 1280px) 650px, (min-width: 768px) 55vw, 90vw"
                }
                className="block h-auto w-full"
              />
            );
            return (
              <div
                key={item.key}
                className={`grid min-w-0 grid-cols-1 items-center gap-8 md:gap-14 ${
                  flip ? "md:grid-cols-[1.6fr_1fr]" : "md:grid-cols-[1fr_1.6fr]"
                }`}
              >
                <Reveal className={`min-w-0 ${flip ? "md:order-2" : ""}`}>
                  <p className="text-eyebrow font-semibold uppercase text-teal-deep">{item.lot}</p>
                  <h3 className="mt-2 font-display text-h3 text-ink">{item.title}</h3>
                  <p className="mt-3 max-w-md text-body text-ink/70">{item.body}</p>
                  <SimulatedBadge className="mt-5" />
                </Reveal>

                <Reveal
                  delay={100}
                  variant="materialize"
                  className={`min-w-0 ${flip ? "md:order-1" : ""}`}
                >
                  <figure
                    className={
                      isPhone ? "mx-auto w-full max-w-[17rem]" : "relative w-full"
                    }
                  >
                    {isPhone ? (
                      <PhoneFrame>{screen}</PhoneFrame>
                    ) : (
                      <LaptopFrame>{screen}</LaptopFrame>
                    )}
                    <figcaption className="mt-4 text-small text-ink/70">
                      {item.lot}. {appScreens.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
