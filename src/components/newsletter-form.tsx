"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

type FormState = { message?: string; error?: string };

async function subscribe(_previousState: FormState, formData: FormData): Promise<FormState> {
  // Demo action. Replace this simulated request with your API or Server Action later.
  await new Promise((resolve) => window.setTimeout(resolve, 1000));
  const email = String(formData.get("email") ?? "").trim();

  if (!email.toLowerCase().endsWith(".edu.pk")) {
    return { error: "Please use your university email address ending in .edu.pk." };
  }

  return { message: `Subscribed ${email} to CampusMart updates!` };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="button button-primary" type="submit" disabled={pending}>
      {pending ? "Subscribing…" : "Subscribe"}
    </button>
  );
}

export function NewsletterForm() {
  const [state, formAction] = useActionState(subscribe, {});

  return (
    <form action={formAction} className="newsletter-form">
      <label className="field-label" htmlFor="newsletter-email">University email</label>
      <div className="newsletter-controls">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="you@umt.edu.pk"
          className="text-input"
        />
        <SubmitButton />
      </div>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      {state.message && <p className="form-success" role="status">{state.message}</p>}
    </form>
  );
}
