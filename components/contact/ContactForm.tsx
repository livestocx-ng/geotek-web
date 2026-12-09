"use client";

import { FormEvent, useState } from "react";
import { contact, contactPage, social } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/cn";

type SubmitState = "idle" | "submitting" | "success" | "error";
type TopicId = (typeof contactPage.topics)[number]["id"];

export function ContactForm() {
  const [topicId, setTopicId] = useState<TopicId>(contactPage.topics[0]?.id ?? "general");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeTopic =
    contactPage.topics.find((topic) => topic.id === topicId) ??
    contactPage.topics[0];

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      organization: String(data.get("organization") ?? "").trim(),
      subject: String(data.get("subject") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      topic: String(data.get("topic") ?? activeTopic?.title ?? "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(
          result?.message || "Something went wrong. Please try again.",
        );
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Unable to send your message. Please try again.");
    }
  }

  return (
    <>
      <section className="bg-secondary py-14 sm:py-20">
        <Container>
          <SectionHeading title={contactPage.topicsTitle} />
          <ul className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-4">
            {contactPage.topics.map((topic) => {
              const selected = topic.id === topicId;
              return (
                <li key={topic.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setTopicId(topic.id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex h-full w-full flex-col rounded-2xl border px-5 py-5 text-left transition-colors sm:px-5 sm:py-6",
                      selected
                        ? "border-text-interaction bg-background"
                        : "border-border bg-background/50 hover:border-foreground/25 hover:bg-background",
                    )}
                  >
                    <span className="font-display text-lg font-semibold text-foreground sm:text-xl">
                      {topic.title}
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {topic.body}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-background py-14 sm:py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <aside className="rounded-3xl border border-border bg-secondary/60 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              {contactPage.infoTitle}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              {contactPage.infoLede}
            </p>

            <dl className="mt-10 space-y-8 border-t border-border pt-8">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Email
                </dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all text-base font-semibold text-foreground hover:text-text-interaction"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Location
                </dt>
                <dd className="mt-2 space-y-1 text-base text-foreground">
                  {contact.address.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </dd>
              </div>
              {"phone" in contact && contact.phone ? (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Phone
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={`tel:${String(contact.phone).replace(/\s/g, "")}`}
                      className="text-base font-semibold text-foreground hover:text-text-interaction"
                    >
                      {contact.phone as string}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Follow us
                </dt>
                <dd className="mt-3 flex flex-wrap gap-3">
                  {social.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-foreground/30 hover:text-foreground"
                    >
                      <SocialIcon label={item.label} />
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>

          <div>
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              {contactPage.formTitle}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {contactPage.formLede}
            </p>

            {status === "success" ? (
              <div
                className="mt-8 rounded-3xl border border-border bg-secondary/60 p-6 sm:p-8"
                role="status"
              >
                <p className="font-display text-xl font-semibold text-foreground">
                  Message sent
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Thanks for reaching out. Our team typically responds within 1
                  to 2 business days.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #0b4f6c, #1578a8)",
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="mt-8 space-y-5 rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] sm:p-8"
              >
                <input
                  type="hidden"
                  name="topic"
                  value={activeTopic?.title ?? ""}
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    required
                    placeholder="name@organization.org"
                  />
                </div>
                <Field
                  label="Organization"
                  name="organization"
                  type="text"
                  placeholder="Agency, NGO, or company"
                />
                <Field
                  label="Subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Short summary of your request"
                  defaultValue={
                    activeTopic ? `${activeTopic.title} enquiry` : undefined
                  }
                  key={activeTopic?.id}
                />
                <label className="block">
                  <span className="text-sm font-semibold text-foreground">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell us about your sites, timeline, and what you need help with..."
                    className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none ring-ring placeholder:text-muted-foreground/70 focus:ring-2"
                  />
                </label>

                {status === "error" && errorMessage ? (
                  <p className="text-sm font-medium text-[var(--brand-red)]" role="alert">
                    {errorMessage}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white shadow-none transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  style={{
                    background: "linear-gradient(135deg, #0b4f6c, #1578a8)",
                  }}
                >
                  {status === "submitting" ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type,
  required,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-foreground">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none ring-ring placeholder:text-muted-foreground/70 focus:ring-2"
      />
    </label>
  );
}
