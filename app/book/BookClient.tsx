"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";

const CONTACT_EMAIL = "t@mrcto.ai";

const REQUEST_TYPES = [
  "Rescue scoping request",
  "Diligence request",
  "Operate waitlist",
  "Something else",
] as const;

type Errors = Partial<Record<"name" | "email" | "brief", string>>;

export default function BookClient() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: REQUEST_TYPES[0] as string,
    link: "",
    brief: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const errs: Errors = {};
    if (!form.name.trim()) errs.name = "Name required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Valid email required";
    if (!form.brief.trim()) errs.brief = "Brief required";
    return errs;
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      const subject = encodeURIComponent(form.type);
      const body = encodeURIComponent(
        [
          `Name: ${form.name}`,
          `Email: ${form.email}`,
          `Request: ${form.type}`,
          `Repo / listing URL: ${form.link || "(none yet)"}`,
          "",
          form.brief,
        ].join("\n")
      );
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setSubmitted(true);
    }
  }

  return (
    <main className="flex flex-col items-center min-h-screen bg-background px-6">
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-4">
        Get a Scoped Answer in 48 Hours
      </h1>
      <p className="text-lg text-muted-foreground text-center mb-8 max-w-xl">
        A repo link or listing URL gets you a scoped answer within 48 hours —
        fixed fee, no meter. The audit report is yours either way.
      </p>
      {submitted ? (
        <div className="text-xl font-semibold text-green-600 mb-8 text-center max-w-xl">
          Your email draft should have opened. If it didn&apos;t, send the same
          details directly to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          .
        </div>
      ) : (
        <form
          className="w-full max-w-xl flex flex-col gap-6 mb-12"
          onSubmit={handleSubmit}
          noValidate
        >
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            aria-label="Request type"
            className="border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-none md:text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {REQUEST_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <Input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-describedby="name-error"
            className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
          {errors.name && (
            <span id="name-error" className="text-red-600 text-sm">
              {errors.name}
            </span>
          )}
          <Input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby="email-error"
            className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
          {errors.email && (
            <span id="email-error" className="text-red-600 text-sm">
              {errors.email}
            </span>
          )}
          <Input
            name="link"
            type="url"
            placeholder="Repo link or listing URL (optional, but it gets you scoped fastest)"
            value={form.link}
            onChange={handleChange}
            className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
          <Textarea
            name="brief"
            placeholder="What's broken, or what deal are you eyeing?"
            value={form.brief}
            onChange={handleChange}
            aria-invalid={!!errors.brief}
            aria-describedby="brief-error"
            className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
          {errors.brief && (
            <span id="brief-error" className="text-red-600 text-sm">
              {errors.brief}
            </span>
          )}
          <Button
            type="submit"
            size="lg"
            className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Open Email Draft
          </Button>
        </form>
      )}
      <p className="text-sm text-muted-foreground text-center mb-8 max-w-xl">
        The form opens a pre-filled email in your mail app. Prefer to write it
        yourself? Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline font-medium">
          {CONTACT_EMAIL}
        </a>{" "}
        directly — a repo link or listing URL gets you a scoped answer within
        48 hours.
      </p>
      <Link href="/" passHref>
        <Button
          variant="outline"
          className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Back to Home
        </Button>
      </Link>
    </main>
  );
}
