import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { privacyPolicy } from "@/lib/content/legal";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/privacy",
  title: "Privacy Policy | FARMILY Technologies",
  description: "What information FARMILY collects through this website, and why.",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow={privacyPolicy.eyebrow}
      title={privacyPolicy.title}
      intro={privacyPolicy.intro}
      sections={privacyPolicy.sections}
      illustration="/images/legal/privacy.svg"
    />
  );
}
