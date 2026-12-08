export const GEOTEK_API_BASE_URL =
  process.env.GEOTEK_API_BASE_URL?.replace(/\/$/, "") ||
  "https://infra-geotek.livestocx.xyz";

export type ContactUsPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  organization?: string;
  topic?: string;
};

export function buildContactMessage({
  message,
  organization,
  topic,
}: Pick<ContactUsPayload, "message" | "organization" | "topic">) {
  const lines = [message.trim()];

  if (organization?.trim()) {
    lines.push("", `Organization: ${organization.trim()}`);
  }
  if (topic?.trim()) {
    lines.push(`Topic: ${topic.trim()}`);
  }

  return lines.join("\n");
}
