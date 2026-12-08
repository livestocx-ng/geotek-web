import { NextResponse } from "next/server";
import {
  GEOTEK_API_BASE_URL,
  buildContactMessage,
  type ContactUsPayload,
} from "@/lib/geotek-api";

type ContactBody = Partial<ContactUsPayload>;

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(request: Request) {
  let body: ContactBody;

  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json(
      { message: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const organization = body.organization?.trim() ?? "";
  const topic = body.topic?.trim() ?? "";

  if (
    !isNonEmptyString(name) ||
    !isNonEmptyString(email) ||
    !isNonEmptyString(subject) ||
    !isNonEmptyString(message)
  ) {
    return NextResponse.json(
      {
        message:
          "Name, email, subject, and message are required.",
      },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { message: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  const payload = {
    name,
    email,
    subject,
    message: buildContactMessage({ message, organization, topic }),
  };

  try {
    const response = await fetch(
      `${GEOTEK_API_BASE_URL}/support/contact-us`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      let upstreamMessage = "Unable to send your message right now.";
      try {
        const data = (await response.json()) as {
          message?: string | string[];
        };
        if (Array.isArray(data.message)) {
          upstreamMessage = data.message.join(" ");
        } else if (typeof data.message === "string" && data.message) {
          upstreamMessage = data.message;
        }
      } catch {
        // keep default message
      }

      return NextResponse.json(
        { message: upstreamMessage },
        { status: response.status >= 500 ? 502 : response.status },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Message sent successfully.",
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to reach the Geotek support service." },
      { status: 502 },
    );
  }
}
