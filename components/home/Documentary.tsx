import { documentaryUrl } from "@/content/site";
import { Container } from "@/components/ui/Container";

const START_SECONDS = 2;

function embedSrc(url: string) {
  const id = new URL(url).searchParams.get("v");
  const params = new URLSearchParams({
    start: String(START_SECONDS),
    rel: "0",
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

export function Documentary() {
  return (
    <section aria-label="Documentary" className="bg-background pt-10 sm:pt-14">
      <Container>
        <div className="overflow-hidden rounded-2xl bg-black ring-1 ring-border">
          <iframe
            className="aspect-video w-full"
            src={embedSrc(documentaryUrl)}
            title="Creatives for Our Future, a BBC StoryWorks film"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </Container>
    </section>
  );
}
