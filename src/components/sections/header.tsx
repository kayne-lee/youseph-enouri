"use client";

import { Menu, X } from "lucide-react";
import { MouseEvent, useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navItems } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);

  function handleAnchorClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith("#")) {
      return;
    }

    const target = document.querySelector(href);
    if (!target) {
      return;
    }

    event.preventDefault();
    setOpen(false);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-line/70 bg-background/78 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(event) => handleAnchorClick(event, "#top")}
          className="focus-ring flex items-center gap-3 rounded-md"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-panel font-semibold">
            YE
          </span>
          <span className="hidden text-sm font-semibold uppercase tracking-[0.18em] text-foreground sm:block">
            Youseph Enouri
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => handleAnchorClick(event, item.href)}
              className="focus-ring rounded-md px-3 py-2 text-sm font-medium text-muted transition hover:bg-panel hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-line bg-panel text-foreground lg:hidden"
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "grid overflow-hidden border-t border-line bg-background/96 transition-all lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <nav aria-label="Mobile navigation" className="min-h-0">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleAnchorClick(event, item.href)}
                className="focus-ring rounded-md px-3 py-3 text-sm font-semibold text-muted transition hover:bg-panel hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
