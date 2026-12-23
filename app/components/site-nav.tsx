"use client";

import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#canvas", label: "Canvas" },
  { href: "#moments", label: "Moments" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="on-dark sticky top-0 z-50 bg-leaf text-petal">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Nafisa Muniyat, back to top"
          className="signature text-peony"
        >
          Muniyat
        </a>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-peony">
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="-mr-2 h-11 px-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="absolute inset-x-0 top-full flex h-[calc(100svh-4rem)] flex-col gap-3 bg-leaf px-5 pt-10 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display py-1 text-5xl"
            >
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
