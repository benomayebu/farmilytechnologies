import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import IOSTapFix from "@/components/IOSTapFix";
import "./globals.css";

// One typeface for the whole site, matching the pitch deck's clean
// sans-serif. Italic is loaded so the quotes don't use a faked slant.
const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const siteUrl = "https://farmilytechnologies.com";
const title = "FARMILY | Know when a refrigerated shipment gets too warm";
const description =
  "FARMILY helps refrigerated food importers and distributors spot temperature problems in transit and share a verifiable temperature record with the buyer at delivery.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "FARMILY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const NO_SCRIPT_CSS =
  ".reveal,.reveal-materialize,.animate-hero-line{opacity:1!important;transform:none!important;animation:none!important}";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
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
