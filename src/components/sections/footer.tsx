import { contact } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>I am Youseph Enouri, a Mechanical Engineering Co-op Student.</p>
        <div className="flex flex-wrap gap-4">
          <a className="focus-ring rounded-md hover:text-foreground" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <a
            className="focus-ring rounded-md hover:text-foreground"
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
