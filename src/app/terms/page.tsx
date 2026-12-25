import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { termsOfUse, termsUpdated } from "@/lib/content/legal";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/terms",
  title: "Terms of Use | FARMILY Technologies",
  description: "The terms covering your use of farmilytechnologies.com.",
});

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow={termsOfUse.eyebrow}
      title={termsOfUse.title}
      intro={termsOfUse.intro}
      sections={termsOfUse.sections}
      illustration="/images/legal/terms.svg"
      updated={termsUpdated}
    />
  );
}
