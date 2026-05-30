import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/lib/content";

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="My practical toolset spans mechanical design, manufacturing, consulting, and prototyping."
          description="I group my skills by how I use them in real work: model the system, analyze the behavior, prepare it for manufacturing, build the prototype, and communicate the tradeoffs."
          align="center"
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <Reveal
                key={group.title}
                delay={index * 0.04}
                className="rounded-lg border border-line bg-background p-5"
              >
                <Icon aria-hidden="true" className="h-6 w-6 text-accent-cyan" />
                <h3 className="mt-5 text-lg font-semibold text-foreground">{group.title}</h3>
                <ul className="mt-5 grid gap-3">
                  {group.skills.map((skill) => (
                    <li key={skill} className="text-sm leading-6 text-muted">
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
