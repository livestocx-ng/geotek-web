import Link from "next/link";
import { termsOfService } from "@/content/terms";
import { LegalDocument } from "@/components/legal/LegalDocument";

export function TermsOfService() {
  return (
    <LegalDocument title={termsOfService.title} updated={termsOfService.updated}>
      <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
        {termsOfService.intro}
      </p>

      <div className="mt-12 flex flex-col gap-12 sm:mt-16 sm:gap-14">
        {termsOfService.sections.map((section, index) => (
          <section key={section.title}>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
              <span className="mr-3 text-text-interaction">
                {String(index + 1).padStart(2, "0")}
              </span>
              {section.title}
            </h2>
            <div className="mt-5 border-y border-slate-200 bg-slate-100 px-4 py-4 sm:px-5 sm:py-5">
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-muted-foreground"
                >
                  {section.title === "Privacy and Data Protection" ? (
                    <PrivacyParagraph text={paragraph} />
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-14 border-t border-border pt-8 text-base leading-relaxed text-muted-foreground">
        {termsOfService.closing}
      </p>
    </LegalDocument>
  );
}

function PrivacyParagraph({ text }: { text: string }) {
  const label = "Privacy Policy";
  const parts = text.split(label);

  return (
    <>
      {parts.map((part, index) => (
        <span key={`${index}-${part.slice(0, 12)}`}>
          {index > 0 ? (
            <Link
              href="/privacy-policy"
              className="font-medium text-text-interaction underline decoration-text-interaction/30 underline-offset-4 transition-colors hover:decoration-text-interaction"
            >
              {label}
            </Link>
          ) : null}
          {part}
        </span>
      ))}
    </>
  );
}
