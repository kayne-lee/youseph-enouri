"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Mail, Wrench } from "lucide-react";
import Image from "next/image";
import { MouseEvent } from "react";
import { contact } from "@/lib/content";

const stats = [
  { label: "Current path", value: "Mechanical Engineering Co-op" },
  { label: "University", value: "University of Guelph" },
  { label: "Focus", value: "Design, manufacturing, vibration, medtech" }
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  function handleAnchorClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith("#")) {
      return;
    }

    const target = document.querySelector(href);
    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  }

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-md border border-line bg-panel px-3 py-2 text-sm font-medium text-muted">
            <Wrench aria-hidden="true" className="h-4 w-4 text-accent-amber" />
            I build practical engineering systems
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
            Mechanical Engineering Co-op Student Building Real-World Solutions
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
            I am a Mechanical Engineering Co-op student with experience spanning
            engineering consulting, vibration mitigation systems, heavy equipment
            manufacturing, product development, and biomedical innovation.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              onClick={(event) => handleAnchorClick(event, "#projects")}
              className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:opacity-90"
            >
              View Projects
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href="#experience"
              onClick={(event) => handleAnchorClick(event, "#experience")}
              className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent-cyan"
            >
              Experience
              <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </a>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-line bg-panel px-5 py-3 text-sm font-semibold text-muted opacity-60"
            >
              Resume Coming Soon
              <Download aria-hidden="true" className="h-4 w-4" />
            </button>
            <a
              href={`mailto:${contact.email}`}
              className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent-green"
            >
              Contact Me
              <Mail aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>

          <dl className="mt-10 grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-line bg-panel/70 p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </dt>
                <dd className="mt-2 text-sm font-semibold text-foreground">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
          className="relative min-h-[560px] lg:min-h-[680px]"
        >
          <div className="absolute right-0 top-0 h-[72%] w-[82%] overflow-hidden rounded-lg border border-line bg-panel shadow-soft">
            <Image
              src="/assets/headshot/youseph-enouri.png"
              alt="Professional headshot of Youseph Enouri"
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 92vw"
              className="object-cover"
            />
          </div>
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-16 hidden h-36 w-52 rounded-lg border border-accent-cyan/40 bg-panel/82 p-4 shadow-glass backdrop-blur md:block"
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="h-full rounded-md bg-grid-fade bg-[length:20px_20px] p-4">
              <div className="h-2 w-20 rounded-sm bg-accent-cyan" />
              <div className="mt-5 h-2 w-32 rounded-sm bg-foreground/70" />
              <div className="mt-3 h-2 w-24 rounded-sm bg-accent-amber" />
            </div>
          </motion.div>
          <div className="absolute bottom-10 left-0 w-[68%] overflow-hidden rounded-lg border border-line bg-panel shadow-soft">
            <Image
              src="/assets/projects/belt-guard-installed.jpeg"
              alt="Installed heavy equipment belt guard project"
              width={1160}
              height={1547}
              sizes="(min-width: 1024px) 26vw, 70vw"
              className="aspect-[4/3] object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-5 w-[52%] overflow-hidden rounded-lg border border-line bg-panel shadow-soft">
            <Image
              src="/assets/projects/turbo-v6-exploded.png"
              alt="Exploded CAD assembly of a turbo V6 engine"
              width={973}
              height={742}
              sizes="(min-width: 1024px) 22vw, 58vw"
              className="aspect-[4/3] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
