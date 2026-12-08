import { Footer } from "@/components/shell/Footer";
import { Header } from "@/components/shell/Header";

export function SiteFrame({
  children,
  onHero = false,
}: {
  children: React.ReactNode;
  onHero?: boolean;
}) {
  return (
    <>
      <Header onHero={onHero} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
