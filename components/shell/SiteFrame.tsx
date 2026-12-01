import { PageEnter } from "@/components/motion/PageEnter";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <PageEnter>{children}</PageEnter>
      <Footer />
    </>
  );
}
