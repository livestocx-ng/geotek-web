import { privacyPolicy } from "@/content/privacy";
import { createPageMetadata } from "@/lib/seo";
import { PrivacyPolicy } from "@/components/legal/PrivacyPolicy";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: privacyPolicy.title,
  description: privacyPolicy.description,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <SiteFrame>
      <PrivacyPolicy />
    </SiteFrame>
  );
}
