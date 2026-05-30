import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { proofPoints } from "@/lib/content";

export function AboutSection() {
  return (
    <section id="about" className="section-padding border-t border-line/70 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="I am a mechanical engineering student shaped by real builds, real constraints, and cross-domain work."
          description="I am a Mechanical Engineering Co-op student at the University of Guelph with experience across engineering consulting, manufacturing, product development, mechanical design, and innovation."
        />

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal className="overflow-hidden rounded-lg border border-line bg-panel shadow-soft">
            <Image
              src="/assets/portfolio/portfolio-board-1.png"
              alt="Engineering portfolio board showing CAD, electronics, and manufacturing projects"
              width={1545}
              height={2000}
              sizes="(min-width: 1024px) 34vw, 92vw"
              className="h-full max-h-[720px] w-full object-cover object-top"
            />
          </Reveal>

          <div className="grid gap-6">
            <Reveal className="glass-panel rounded-lg p-6 sm:p-8">
              <p className="text-lg leading-9 text-muted">
                My work has included vibration mitigation systems for buildings and
                structures, heavy equipment manufacturing, aerial work platform engineering,
                medical device development, mechanical design, and hands-on prototyping. The
                thread across my portfolio is practical execution: moving ideas from concept
                through design, prototyping, manufacturing, testing, and implementation.
              </p>
              <p className="mt-6 text-lg leading-9 text-muted">
                I position that progression clearly: early mechanical design and CAD work,
                shop-floor manufacturing ownership, consulting exposure in vibration control,
                and a founder-level student role building SpectraMed VitalScan.
              </p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {proofPoints.slice(0, 4).map((point, index) => {
                const Icon = point.icon;

                return (
                  <Reveal
                    key={point.label}
                    delay={index * 0.05}
                    className="rounded-lg border border-line bg-panel p-5"
                  >
                    <Icon aria-hidden="true" className="h-5 w-5 text-accent-cyan" />
                    <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
                      {point.label}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{point.value}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
