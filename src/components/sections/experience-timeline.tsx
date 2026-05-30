"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ExperienceTimeline() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="section-padding bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience Timeline"
          title="My progression from equipment manufacturing to vibration consulting and biomedical product development."
          description="I present every role as co-op, student, undergraduate, founder, or student project leadership experience."
        />

        <div className="relative grid gap-4">
          <div className="absolute bottom-0 left-4 top-0 hidden w-px bg-line md:block" />
          {experiences.map((experience, index) => {
            const expanded = active === index;

            return (
              <motion.article
                key={`${experience.company}-${experience.period}`}
                initial={reduceMotion ? false : { opacity: 0, x: -16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="relative md:pl-12"
              >
                <span className="absolute left-[0.55rem] top-7 hidden h-4 w-4 rounded-sm border border-accent-cyan bg-background md:block" />
                <button
                  type="button"
                  onClick={() => setActive(expanded ? -1 : index)}
                  aria-expanded={expanded}
                  className={cn(
                    "focus-ring grid w-full gap-5 rounded-lg border p-5 text-left transition sm:grid-cols-[1fr_auto] sm:items-center",
                    expanded
                      ? "border-accent-cyan bg-background"
                      : "border-line bg-panel hover:border-accent-cyan/70"
                  )}
                >
                  <span className="flex min-w-0 gap-4">
                    {experience.logo ? (
                      <span className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-white p-2">
                        <Image
                          src={experience.logo}
                          alt={`${experience.company} logo`}
                          fill
                          sizes="56px"
                          className="object-contain p-1"
                        />
                      </span>
                    ) : (
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg border border-line bg-panelStrong text-sm font-semibold text-accent-amber">
                        {experience.company.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    <span>
                      <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-accent-amber">
                        {experience.period} / {experience.type}
                      </span>
                      <span className="mt-2 block text-xl font-semibold text-foreground">
                        {experience.role}
                      </span>
                      <span className="mt-1 block text-base text-muted">{experience.company}</span>
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn("h-5 w-5 text-muted transition", expanded && "rotate-180")}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={reduceMotion ? undefined : { height: "auto", opacity: 1 }}
                      exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-b-lg border-x border-b border-line bg-background p-5 sm:p-6">
                        <p className="max-w-4xl text-base leading-8 text-muted">
                          {experience.summary}
                        </p>
                        <ul className="mt-5 grid gap-3 text-sm leading-7 text-muted sm:grid-cols-2">
                          {experience.bullets.map((bullet) => (
                            <li key={bullet} className="flex gap-3">
                              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-sm bg-accent-cyan" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {experience.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-line bg-panel px-3 py-1 text-xs font-semibold text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
