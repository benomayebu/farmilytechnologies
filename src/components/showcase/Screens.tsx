import Image from "next/image";
import Enlarge from "@/components/showcase/Enlarge";
import { designNote } from "@/lib/content/showcase";

type Picture = { src: string; width: number; height: number; alt: string };

/** A phone from the design package. The phone's frame is part of the picture. */
export function PhoneShot({ picture, className = "" }: { picture: Picture; className?: string }) {
  return (
    <Image
      src={picture.src}
      width={picture.width}
      height={picture.height}
      alt={picture.alt}
      sizes="(min-width: 768px) 300px, 260px"
      className={`mx-auto h-auto w-full max-w-[16rem] drop-shadow-xl md:max-w-[18rem] ${className}`}
    />
  );
}

/** A wide screen with a way to see it larger, so small chart text is readable. */
export function ChartShot({ picture, tone = "light" }: { picture: Picture; tone?: "light" | "dark" }) {
  return (
    <Enlarge picture={picture} className="group block cursor-zoom-in">
      <Image
        src={picture.src}
        width={picture.width}
        height={picture.height}
        alt={picture.alt}
        sizes="(min-width: 1152px) 680px, 90vw"
        className="block h-auto w-full rounded-2xl shadow-xl shadow-ink/15 ring-1 ring-line"
      />
      <span
        className={`mt-2 inline-flex min-h-11 items-center text-small font-medium underline underline-offset-4 ${
          tone === "dark" ? "text-mint decoration-mint/50 group-hover:decoration-mint" : "text-teal-deep decoration-teal-deep/40 group-hover:decoration-teal-deep"
        }`}
      >
        Enlarge the picture
      </span>
    </Enlarge>
  );
}

export function DesignNote({ className = "" }: { className?: string }) {
  return <p className={`text-small ${className}`}>{designNote}</p>;
}
