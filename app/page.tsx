import { brand } from "@/content/site";
import { createPageMetadata, shareImages } from "@/lib/seo";
import { Applications } from "@/components/home/Applications";
import { Benefits } from "@/components/home/Benefits";
import { Documentary } from "@/components/home/Documentary";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Mission } from "@/components/home/Mission";
import { SetupCta } from "@/components/home/SetupCta";
import { Sponsors } from "@/components/home/Sponsors";
import { Steps } from "@/components/home/Steps";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: brand.title,
  description: brand.description,
  path: "/",
  image: shareImages.home,
});

export default function HomePage() {
  return (
    <SiteFrame onHero>
      <Hero />
      <Sponsors />
      <Documentary />
      <Intro />
      <Steps />
      <Applications />
      {/* <Benefits /> */}
      <SetupCta />
      <Mission />
    </SiteFrame>
  );
}
