"use client";

import { useState } from "react";

// TODO: replace with your real Formspree endpoint.
// 1. Go to https://formspree.io and create a free account.
// 2. Create a new form — it gives you a URL like https://formspree.io/f/abcdwxyz
// 3. Paste that URL below, replacing the placeholder.
const FORM_ENDPOINT = "https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-border bg-surface p-8 text-center">
        <p className="font-serif text-xl">Message sent!</p>
        <p className="mt-2 text-muted">
          Thank you for reaching out — I&rsquo;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-xs uppercase tracking-wide text-muted">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-xs uppercase tracking-wide text-muted">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent"
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="mb-1 block text-xs uppercase tracking-wide text-muted">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-xs uppercase tracking-wide text-muted">
          Your Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-sm bg-ink px-7 py-3 text-sm tracking-wide text-background transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-700">
          Something went wrong — this form isn&rsquo;t fully connected yet.
          Please email directly for now.
        </p>
      )}
    </form>
  );
}
