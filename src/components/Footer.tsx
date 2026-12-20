import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const NAV = [
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-paper">
      <Container className="flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Link href="/" aria-label="FARMILY home" className="flex items-center gap-2.5">
            {/* 579x640 source, shown 48px tall. */}
            <Image
              src="/logo.png"
              alt=""
              width={43}
              height={48}
              className="h-12 w-auto invert"
            />
            <span className="font-display text-lg font-bold tracking-wide">FARMILY</span>
          </Link>
          <p className="mt-4 text-small text-paper/70">
            We&apos;re building software to help food distributors and buyers review
            temperature concerns together.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-small">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 min-w-11 items-center py-3 text-paper/70 transition-colors hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="text-small">
          <p className="text-paper/60">Get in touch</p>
          <a
            href="mailto:benjamin.omayebu@farmilytechnologies.com"
            className="mt-1 inline-block py-3 text-paper [overflow-wrap:anywhere] transition-colors hover:text-wheat"
          >
            benjamin.omayebu@farmilytechnologies.com
          </a>
        </div>
      </Container>

      <div className="border-t border-paper/10">
        <Container className="flex flex-col gap-2 py-5 text-small text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Farmily Technologies.</p>
          <p>Working prototype. The demo uses simulated data, not a real sensor.</p>
        </Container>
      </div>
    </footer>
  );
}
