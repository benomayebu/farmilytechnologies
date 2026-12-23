import type { CSSProperties, ReactNode } from "react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionBackdrop from "@/components/ui/SectionBackdrop";

/**
 * Light shade for a photo whose subject sits on the right. The supplied
 * photos already fade to pale on the left, so this only firms up the strip
 * behind the headline and leaves the subject clear.
 */
export const PALE_RIGHT_OVERLAY =
  "lg:bg-gradient-to-r lg:from-paper-deep/85 lg:from-35% lg:via-paper-deep/55 lg:via-65% lg:to-transparent lg:to-85% xl:from-paper-deep/80 xl:from-20% xl:via-paper-deep/30 xl:via-45% xl:to-65%";

/**
 * Navy shade for the dark heroes: solid behind the headline on the left,
 * clearing to the photo's subject on the right. Wide screens only; phones
 * show the photo as a band above solid navy.
 */
export const NAVY_LEFT_OVERLAY =
  "lg:bg-gradient-to-r lg:from-ink lg:from-40% lg:via-ink/85 lg:via-60% lg:to-ink/0 lg:to-90% xl:from-30% xl:via-50% xl:to-80%";

export type PageHeroBackdrop = {
  image: string;
  /** A separate crop for phones. */
  mobileImage?: string;
  /** Height of the photo band on narrow screens. Default 14rem. */
  bandHeight?: string;
  position?: string;
  mobilePosition?: string;
  overlay?: string;
};

export default function PageHero({
  eyebrow,
  title,
  children,
  backdrop,
  tone = "light",
  compact = false,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  /** Optional decorative photo behind the hero. On phones it shows as a
   *  clear band above the text. */
  backdrop?: PageHeroBackdrop;
  /** "dark" sets white text on navy, for the photo banners. */
  tone?: "light" | "dark";
  /** Less space above and below, when the page's main scene follows. */
  compact?: boolean;
}) {
  const dark = tone === "dark";
  const band = backdrop?.bandHeight ?? "14rem";
  return (
    <section
      className={`relative isolate overflow-hidden border-b ${dark ? "border-ink bg-ink" : "border-line bg-paper-deep"}`}
      style={backdrop ? ({ "--hero-band": band } as CSSProperties) : undefined}
    >
      {backdrop && (
        <SectionBackdrop
          image={backdrop.image}
          mobileImage={backdrop.mobileImage}
          position={backdrop.position ?? "right center"}
          mobilePosition={backdrop.mobilePosition}
          overlay={backdrop.overlay ?? (dark ? NAVY_LEFT_OVERLAY : PALE_RIGHT_OVERLAY)}
          band={{ below: "lg", height: band, fade: dark ? "var(--ink)" : "var(--paper-deep)" }}
        />
      )}
      <Container
        className={`${compact ? "py-8 lg:py-12" : "section-standard"} ${backdrop ? "max-lg:pt-(--hero-band)" : ""}`}
      >
        <Eyebrow tone={dark ? "paper" : "ink"} className={dark ? "text-mint!" : ""}>
          {eyebrow}
        </Eyebrow>
        <h1 className={`mt-6 font-display text-h1 ${dark ? "max-w-xl text-paper" : "max-w-3xl text-ink"}`}>
          {title}
        </h1>
        {children && (
          <div className={`mt-6 max-w-xl text-body-lg ${dark ? "text-paper/85" : "text-ink/70"}`}>
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
