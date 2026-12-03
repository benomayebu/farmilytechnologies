"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import { CloseIcon, MenuIcon } from "@/components/icons";

// "How it works" keeps the /solution address so existing links still work.
// "Try the demo" jumps to the demo on that page; it is never marked current.
const NAV = [
  { href: "/", label: "Home" },
  { href: "/solution", label: "How it works" },
  { href: "/solution#demo", label: "Try the demo" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
];

const PILOT = { href: "/contact", label: "Discuss a pilot" };

function isActive(href: string, pathname: string | null) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : !!pathname?.startsWith(href);
}

const MENU_ID = "mobile-menu";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the menu whenever the route changes. Adjusting state during render
  // (instead of in an effect) is React's recommended pattern for this.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the menu and hands focus back to the button that opened it.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`material-header sticky top-0 z-50 ${scrolled ? "is-scrolled" : ""}`}
    >

      <Container className="flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex items-center"
          onClick={() => setOpen(false)}
        >
          {/* Source is 579x640; width/height are the largest size it is shown
              at (64px tall), keeping that ratio, so Next serves a 1x/2x file
              sized for the header instead of the full PNG. */}
          <Image
            src="/logo.png"
            alt="FARMILY"
            width={58}
            height={64}
            preload
            className="h-14 w-auto sm:h-16"
          />
        </Link>

        {/* Desktop nav leaves out "Home": the logo already links there. */}
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.filter((item) => item.href !== "/").map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-sm py-1 text-body font-medium transition-colors active:opacity-60 ${
                  active ? "text-ink" : "text-ink/70 hover:text-ink"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-wheat" />
                )}
              </Link>
            );
          })}
        </nav>

        <Link
          href={PILOT.href}
          aria-current={isActive(PILOT.href, pathname) ? "page" : undefined}
          className="hidden rounded-full border border-ink/25 px-5 py-2.5 text-body font-medium text-ink transition-[background-color,color,border-color,transform] duration-200 ease-out hover:border-ink hover:bg-ink/5 active:scale-[0.97] aria-[current=page]:border-ink lg:inline-flex"
        >
          {PILOT.label}
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={MENU_ID}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex min-h-11 items-center gap-2 rounded-lg px-2 text-body font-medium text-ink transition-transform duration-150 active:scale-95 lg:hidden"
        >
          <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </Container>

      {/* `inert` while closed: the panel is only collapsed visually, so without
          it its links would still be reachable with Tab. */}
      <div
        id={MENU_ID}
        inert={!open}
        className={`grid border-line bg-paper transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] lg:hidden ${
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label="Main">
            <Container className="flex flex-col gap-1 py-4">
              {[...NAV, PILOT].map((item) => {
                const active = isActive(item.href, pathname);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-2 py-3 text-base font-medium text-ink/80 transition-colors active:bg-ink/10 hover:bg-ink/5 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </Container>
          </nav>
        </div>
      </div>
    </header>
  );
}
