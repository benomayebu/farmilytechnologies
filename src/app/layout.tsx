import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import IOSTapFix from "@/components/IOSTapFix";
import { STORY } from "@/lib/features";
import { HOME, SITE_URL, pageMeta, structuredData } from "@/lib/seo";
import "./globals.css";

// One typeface for the whole site, matching the pitch deck's clean
// sans-serif. Italic is loaded so the quotes don't use a faked slant.
const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), ...pageMeta(HOME) };

const NO_SCRIPT_CSS =
  ".reveal,.reveal-materialize,.animate-hero-card{opacity:1!important;transform:none!important;animation:none!important}" +
  ".step-panel{display:block!important;margin-bottom:4rem}.step-tabs,.step-pager{display:none!important}" +
  // The redesign shows every version side by side instead of the buttons.
  ".version{display:block!important;margin-bottom:1rem}.needs-js{display:none!important}";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Page changes jump straight to the top; links within a page still glide.
      data-scroll-behavior="smooth"
      data-story={STORY ? "" : undefined}
      className={`${publicSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-body antialiased">
        {/* With JavaScript off, Reveal never adds .is-visible, so everything below
            the hero would stay at opacity 0. This only applies when scripts are
            disabled; visitors with JavaScript see no change. */}
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only rounded-full bg-ink text-small font-medium text-paper focus:not-sr-only focus:fixed focus:px-5 focus:py-3 focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to main content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <IOSTapFix />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 scroll-mt-20 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
