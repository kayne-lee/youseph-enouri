"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeAssetIndex, setActiveAssetIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const project = projects[activeProjectIndex];
  const activeAsset = project.assets[Math.min(activeAssetIndex, project.assets.length - 1)];

  const activeProjectKey = useMemo(
    () => `${project.title}-${activeAsset.src}`,
    [activeAsset.src, project.title]
  );

  function selectProject(index: number) {
    setActiveProjectIndex(index);
    setActiveAssetIndex(0);
  }

  return (
    <section id="projects" className="section-padding border-y border-line bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="My engineering case studies use real artifacts, not generic portfolio cards."
          description="I organize my work around the story recruiters need to understand: practical manufacturing execution, consulting exposure, mechanical design rigor, and ambitious biomedical innovation."
        />

        <div className="grid gap-4 lg:grid-cols-4">
          {projects.map((item, index) => {
            const Icon = item.icon;
            const selected = index === activeProjectIndex;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => selectProject(index)}
                className={cn(
                  "focus-ring rounded-lg border p-4 text-left transition",
                  selected
                    ? "border-accent-cyan bg-panelStrong"
                    : "border-line bg-panel hover:border-accent-cyan/70"
                )}
              >
                <Icon
                  aria-hidden="true"
                  className={cn("h-5 w-5", selected ? "text-accent-cyan" : "text-muted")}
                />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent-amber">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-7 text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="overflow-hidden rounded-lg border border-line bg-panel shadow-soft">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProjectKey}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.3 }}
                className="relative min-h-[320px] bg-panelStrong sm:min-h-[520px]"
              >
                {activeAsset.kind === "video" ? (
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    src={activeAsset.src}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    aria-label={activeAsset.alt}
                  />
                ) : (
                  <Image
                    src={activeAsset.src}
                    alt={activeAsset.alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 92vw"
                    className="object-cover"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/78 to-transparent p-5 text-white">
                  <p className="text-sm font-semibold">{activeAsset.caption}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="grid grid-cols-2 gap-3 border-t border-line bg-background p-3 sm:grid-cols-4">
              {project.assets.map((asset, index) => (
                <button
                  key={asset.src}
                  type="button"
                  onMouseEnter={() => setActiveAssetIndex(index)}
                  onFocus={() => setActiveAssetIndex(index)}
                  onClick={() => setActiveAssetIndex(index)}
                  className={cn(
                    "focus-ring relative h-24 overflow-hidden rounded-md border text-left transition",
                    activeAssetIndex === index ? "border-accent-cyan" : "border-line"
                  )}
                >
                  {asset.kind === "video" ? (
                    <span className="grid h-full w-full place-items-center bg-panelStrong text-accent-cyan">
                      <Play aria-hidden="true" className="h-6 w-6" />
                    </span>
                  ) : (
                    <Image
                      src={asset.src}
                      alt=""
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <article className="glass-panel rounded-lg p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-cyan">
              {project.role}
            </p>
            <h3 className="mt-4 text-3xl font-semibold leading-tight text-foreground">
              {project.title}
            </h3>
            <p className="mt-5 text-base leading-8 text-muted">{project.description}</p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-line bg-background p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-foreground">{metric.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-5">
              {[
                ["Challenge", project.challenge],
                ["Solution", project.solution],
                ["Outcome", project.outcome]
              ].map(([label, text]) => (
                <div key={label}>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-amber">
                    {label}
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-green">
                Highlights
              </h4>
              <ul className="mt-4 grid gap-2 text-sm leading-7 text-muted">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-accent-cyan"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
