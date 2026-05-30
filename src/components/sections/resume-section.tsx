import { Download, ExternalLink, FileText } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/lib/content";

const resumeRows = [
  ["Current", "Mechanical Engineering Co-op Student, University of Guelph"],
  ["Engineering domains", "Vibration mitigation, heavy equipment, aerial work platforms, biomedical sensing"],
  ["Core tools", "SolidWorks, CATIA, engineering drawings, DFM, prototyping, testing"],
  ["Positioning", "I am a high-performing student with real-world design and manufacturing exposure"]
];

export function ResumeSection() {
  return (
    <section id="resume" className="section-padding border-y border-line bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="My recruiter-ready summary has a direct path to the full PDF."
          description="My portfolio gives the visual case studies. My resume section gives a concise snapshot for recruiters, engineers, and collaborators."
        />

        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="glass-panel rounded-lg p-6 sm:p-8">
            <FileText aria-hidden="true" className="h-8 w-8 text-accent-amber" />
            <h3 className="mt-6 text-2xl font-semibold text-foreground">
              Mechanical Engineering Co-op Student
            </h3>
            <p className="mt-4 text-base leading-8 text-muted">
              My practical mechanical engineering portfolio spans CAD, manufacturing
              support, vibration consulting, prototype development, and founder-level
              student work in medical technology.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-foreground/55 px-5 py-3 text-sm font-semibold text-background/70"
              >
                Resume Coming Soon
                <Download aria-hidden="true" className="h-4 w-4" />
              </button>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent-cyan"
              >
                LinkedIn
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal className="rounded-lg border border-line bg-panel p-2 shadow-soft">
            <div className="rounded-md border border-line bg-background p-6 sm:p-8">
              <div className="flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-cyan">
                    Resume Preview
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold text-foreground">
                    Youseph Enouri
                  </h3>
                </div>
                <p className="text-sm text-muted">yenouri@uoguelph.ca</p>
              </div>
              <dl className="mt-6 grid gap-4">
                {resumeRows.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid gap-2 rounded-lg border border-line bg-panel p-4 sm:grid-cols-[160px_1fr]"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      {label}
                    </dt>
                    <dd className="text-sm leading-6 text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
