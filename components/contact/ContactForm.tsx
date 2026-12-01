"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Radio, TextInput } from "@mantine/core";
import { isNotEmpty, useForm } from "@mantine/form";
import { Check } from "@/components/ui/icons";
import { contactPage } from "@/content/site";

const { fields, interests, submit, success } = contactPage;

/**
 * Front end only. Submitting validates the three answers and shows a success state.
 * Nothing leaves the browser: there is no request, no storage, and no backend.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const done = useRef<HTMLDivElement>(null);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: { name: "", organization: "", interest: interests[0].value as string },
    validate: {
      name: isNotEmpty(fields.name.error),
      organization: isNotEmpty(fields.organization.error),
    },
  });

  useEffect(() => {
    if (sent) done.current?.focus();
  }, [sent]);

  if (sent) {
    return (
      <div ref={done} tabIndex={-1} role="status" className="form-done">
        <span className="form-done__icon" aria-hidden="true">
          <Check size={22} />
        </span>
        <h2>{success.title}</h2>
        <p>{success.body}</p>
        <Button
          variant="line"
          onClick={() => {
            form.reset();
            setSent(false);
          }}
        >
          {success.reset}
        </Button>
      </div>
    );
  }

  return (
    <form className="form" noValidate onSubmit={form.onSubmit(() => setSent(true))}>
      <TextInput
        label={fields.name.label}
        autoComplete="name"
        size="lg"
        required
        key={form.key("name")}
        {...form.getInputProps("name")}
      />
      <TextInput
        label={fields.organization.label}
        autoComplete="organization"
        size="lg"
        required
        key={form.key("organization")}
        {...form.getInputProps("organization")}
      />
      <Radio.Group
        label={fields.interest.label}
        size="md"
        key={form.key("interest")}
        {...form.getInputProps("interest")}
      >
        <div className="form__choices">
          {interests.map((interest) => (
            <Radio.Card key={interest.value} value={interest.value} className="choice">
              <Radio.Indicator />
              <span>{interest.label}</span>
            </Radio.Card>
          ))}
        </div>
      </Radio.Group>
      <Button type="submit" variant="ink" size="lg">
        {submit}
      </Button>
    </form>
  );
}
