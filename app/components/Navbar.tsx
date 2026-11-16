
"use client";

import { useState } from "react";

type NavbarProps = {
  showAbout: boolean;
  showMusic: boolean;
  showProjects: boolean;
};

export default function Navbar({
  showAbout,
  showMusic,
  showProjects,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navigationLinks = [
    { label: "Home", href: "#home" },
    ...(showAbout ? [{ label: "About", href: "#about" }] : []),
    ...(showMusic ? [{ label: "Music", href: "#music" }] : []),
    ...(showProjects ? [{ label: "Projects", href: "#projects" }] : []),
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12"
      >
        <a
          href="#home"
          className="text-xl font-semibold tracking-widest text-accent"
        >
          ♪
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="rounded-md border border-white/30 p-2 text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="mx-4 rounded-lg border border-white/15 bg-[#050D17] p-5 shadow-xl md:hidden"
        >
          <div className="flex flex-col gap-5">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm text-white transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
