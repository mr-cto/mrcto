"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";

type Errors = Partial<Record<"name" | "email" | "brief", string>>;

export default function BookClient() {
  const [form, setForm] = useState({ name: "", email: "", brief: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const errs: Errors = {};
    if (!form.name.trim()) errs.name = "Name required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Valid email required";
    if (!form.brief.trim()) errs.brief = "Project brief required";
    return errs;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      window.location.href = `mailto:hello@example.com?subject=Strategy Call&body=Name: ${form.name}%0AEmail: ${form.email}%0ABrief: ${form.brief}`;
      setSubmitted(true);
    }
  }

  return (
    <main className="flex flex-col items-center min-h-screen bg-background">
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-8">
        Book a Paid Strategy Call
      </h1>
      {submitted ? (
        <div className="text-xl font-semibold text-green-600 mb-8">
          Thank you! We'll be in touch soon.
        </div>
      ) : (
        <form
          className="w-full flex flex-col gap-12 mb-16"
          onSubmit={handleSubmit}
          noValidate
        >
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
          <Textarea
            name="brief"
            placeholder="Project brief"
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
            Submit
          </Button>
        </form>
      )}
      <div className="w-full max-w-md h-32 bg-muted rounded flex items-center justify-center mb-8">
        {/* Placeholder for Cal.com/Calendly embed */}
        <span className="text-muted-foreground">Scheduler coming soon</span>
      </div>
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
