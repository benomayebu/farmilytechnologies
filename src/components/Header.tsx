"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { STORY } from "@/lib/features";

// "How it works" keeps the /solution address so shared links still work.
// The demo gets the strongest button; only the current page is marked.
const EARLIER_NAV = [
  { href: "/solution", label: "How it works" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// The redesign has one action, Contact. Research moves to the footer.
const STORY_NAV = [
  { href: "/solution", label: "How it works" },
  { href: "/buyer-report", label: "Buyer report" },
  { href: "/about", label: "About" },
];
const CONTACT = { href: "/contact", label: "Contact" };
const NAV = STORY ? STORY_NAV : EARLIER_NAV;
const MENU = STORY ? [...STORY_NAV, CONTACT] : EARLIER_NAV;
const ACTION = STORY ? CONTACT : { href: "/solution#demo", label: "Try demo" };

const look = STORY
  ? {
      bar: "story-header",
      logo: "invert",
      name: "text-paper",
      link: (on: boolean) => (on ? "text-paper" : "text-paper/80 hover:text-paper"),
      mark: "bg-mint",
      action: "hidden bg-mint text-ink hover:bg-paper lg:inline-flex",
      menuButton: "text-paper",
      menuWord: "",
      menu: "border-paper/20 bg-ink",
      menuLink: "text-paper/90 active:bg-paper/15 hover:bg-paper/10 hover:text-paper aria-[current=page]:text-mint",
    }
  : {
      bar: "material-header",
      logo: "",
      name: "text-ink",
      link: (on: boolean) => (on ? "text-ink" : "text-ink/70 hover:text-ink"),
      mark: "bg-wheat",
      action: "inline-flex bg-teal-deep text-white hover:bg-ink",
      menuButton: "text-ink",
      menuWord: "hidden min-[400px]:inline",
      menu: "border-line bg-paper",
      menuLink: "text-ink/80 active:bg-ink/10 hover:bg-ink/5 hover:text-ink",
    };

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
      className={`${look.bar} sticky top-0 z-50 ${scrolled ? "is-scrolled" : ""}`}
    >

      <Container className="flex h-20 items-center justify-between">
        <Link
          href="/"
          aria-label="FARMILY home"
          className="flex items-center gap-2 min-[400px]:gap-2.5"
          onClick={() => setOpen(false)}
        >
          {/* Source is 579x640; width/height are the largest size it is shown
              at (64px tall), keeping that ratio, so Next serves a 1x/2x file
              sized for the header instead of the full PNG. */}
          <Image
            src="/logo.png"
            alt=""
            width={58}
            height={64}
            preload
            className={`h-11 w-auto min-[400px]:h-14 sm:h-16 ${look.logo}`}
          />
          <span className={`font-display text-lg font-bold tracking-wide min-[400px]:text-xl ${look.name}`}>FARMILY</span>
        </Link>

        {/* The logo links home, so the nav has no separate Home link. */}
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.filter((item) => item.href !== "/").map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-body font-medium transition-colors active:opacity-60 ${look.link(active)}`}
              >
                {item.label}
                {active && (
                  <span className={`absolute bottom-px left-0 h-[3px] w-full ${look.mark}`} />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={ACTION.href}
            aria-current={isActive(ACTION.href, pathname) ? "page" : undefined}
            className={`group min-h-11 items-center gap-2 rounded-xl px-3.5 py-2 text-small font-semibold transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] sm:px-5 sm:py-2.5 sm:text-body ${look.action}`}
          >
            {ACTION.label}
            <span aria-hidden="true" className="hidden sm:inline">→</span>
          </Link>
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={MENU_ID}
          onClick={() => setOpen((v) => !v)}
          className={`-mr-2 flex min-h-11 items-center gap-2 rounded-lg px-2 text-body font-medium transition-transform duration-150 active:scale-95 lg:hidden ${look.menuButton}`}
        >
          <span aria-hidden="true" className={look.menuWord}>{open ? "Close" : "Menu"}</span>
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
        </div>
      </Container>

      {/* `inert` while closed: the panel is only collapsed visually, so without
          it its links would still be reachable with Tab. */}
      <div
        id={MENU_ID}
        inert={!open}
        className={`grid ${look.menu} transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] lg:hidden ${
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label="Main">
            <Container className="flex flex-col gap-1 py-4">
              {MENU.map((item) => {
                const active = isActive(item.href, pathname);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`rounded-lg px-2 py-3 text-base font-medium transition-colors ${look.menuLink}`}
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
