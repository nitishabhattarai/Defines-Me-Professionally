"use client";

import { useState } from "react";
import { navLinks, profile } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3">
      <div className="scroll-progress" aria-hidden />
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-ink/10 bg-white/75 pl-6 pr-2 shadow-lg shadow-ink/5 backdrop-blur-xl"
      >
        <a href="#top" className="font-display text-xl font-bold tracking-tight">
          {profile.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </a>

        <ul
          id="nav-links"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col rounded-3xl border border-ink/10 bg-white p-4 shadow-xl md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navLinks
            .filter((link) => link.id !== "contact")
            .map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={close}
                  className="block py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
        </ul>

        <div className="flex gap-2">
          <button
            type="button"
            className="rounded-full border border-ink/10 px-4 text-sm font-medium md:hidden"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <a
            href="#contact"
            onClick={close}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            Let&apos;s talk
          </a>
        </div>
      </nav>
    </header>
  );
}
