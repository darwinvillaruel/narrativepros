"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-navy-900/10 bg-cream-dim p-8 text-center">
        <h3 className="font-serif-display text-xl font-semibold text-navy-900">
          Thanks — we&apos;ve got it.
        </h3>
        <p className="mt-2 text-sm text-ink-soft">
          A member of our team will reach out within one business day to
          schedule your free consult.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-navy-900">
          Full name
          <input
            required
            type="text"
            name="name"
            className="rounded-lg border border-navy-900/15 bg-cream px-4 py-3 text-sm text-ink outline-none focus:border-gold-500"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-navy-900">
          Email
          <input
            required
            type="email"
            name="email"
            className="rounded-lg border border-navy-900/15 bg-cream px-4 py-3 text-sm text-ink outline-none focus:border-gold-500"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium text-navy-900">
        What would you like to work on?
        <select
          name="topic"
          className="rounded-lg border border-navy-900/15 bg-cream px-4 py-3 text-sm text-ink outline-none focus:border-gold-500"
        >
          <option>Executive & Leadership Communication</option>
          <option>Public Speaking & Presentations</option>
          <option>Interview & Career Coaching</option>
          <option>Voice, Accent & Clarity</option>
          <option>Media & On-Camera Training</option>
          <option>Group & Corporate Workshops</option>
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-navy-900">
        Tell us about your goal
        <textarea
          required
          name="message"
          rows={5}
          className="resize-none rounded-lg border border-navy-900/15 bg-cream px-4 py-3 text-sm text-ink outline-none focus:border-gold-500"
        />
      </label>

      <button
        type="submit"
        className="mt-2 w-full rounded-full bg-navy-900 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-navy-800 sm:w-fit"
      >
        Request a free consult
      </button>
    </form>
  );
}
