"use client";

import { FormEvent } from "react";
import { Linkedin, Mail, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/lib/content";

export function ContactSection() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(data.get("subject") || "Portfolio inquiry");
    const message = String(data.get("message") || "");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message
    ].join("\n");

    const params = new URLSearchParams({ subject, body });
    window.location.href = `mailto:${contact.email}?${params.toString()}`;
  }

  return (
    <section id="contact" className="section-padding bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Connect about co-op roles, engineering opportunities, technical projects, or collaboration."
          description="You can reach me directly by email or LinkedIn if you are a recruiter, engineer, founder, or collaborator."
          align="center"
        />

        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="grid gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="focus-ring rounded-lg border border-line bg-background p-6 transition hover:border-accent-cyan"
            >
              <Mail aria-hidden="true" className="h-6 w-6 text-accent-cyan" />
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Email
              </p>
              <p className="mt-2 text-lg font-semibold text-foreground">{contact.email}</p>
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="focus-ring rounded-lg border border-line bg-background p-6 transition hover:border-accent-cyan"
            >
              <Linkedin aria-hidden="true" className="h-6 w-6 text-accent-cyan" />
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                LinkedIn
              </p>
              <p className="mt-2 text-lg font-semibold text-foreground">/in/youseph-enouri</p>
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-panel grid gap-4 rounded-lg p-5 sm:grid-cols-2 sm:p-6"
          >
            <label className="grid gap-2 text-sm font-semibold text-foreground">
              Name
              <input
                required
                name="name"
                type="text"
                autoComplete="name"
                className="focus-ring min-h-12 rounded-lg border border-line bg-background px-4 text-sm font-normal text-foreground"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-foreground">
              Email
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                className="focus-ring min-h-12 rounded-lg border border-line bg-background px-4 text-sm font-normal text-foreground"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-foreground sm:col-span-2">
              Subject
              <input
                required
                name="subject"
                type="text"
                className="focus-ring min-h-12 rounded-lg border border-line bg-background px-4 text-sm font-normal text-foreground"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-foreground sm:col-span-2">
              Message
              <textarea
                required
                name="message"
                rows={6}
                className="focus-ring resize-y rounded-lg border border-line bg-background px-4 py-3 text-sm font-normal leading-7 text-foreground"
              />
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:opacity-90 sm:w-auto"
              >
                Send Message
                <Send aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
