import { termsOfService } from "@/content/terms";
import { createPageMetadata } from "@/lib/seo";
import { TermsOfService } from "@/components/legal/TermsOfService";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: termsOfService.title,
  description: termsOfService.description,
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <SiteFrame>
      <TermsOfService />
    </SiteFrame>
  );
}
