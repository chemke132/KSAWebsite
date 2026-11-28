"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { categories, site } from "@/lib/site";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo size={40} priority />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold">{site.fullName}</span>
            <span className="text-xs text-muted">{site.college}</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {categories.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-surface-2 ${
                  isActive(c.href) ? "text-primary" : "text-foreground/80"
                }`}
              >
                {c.label}
              </Link>
            </li>
          ))}
          {/* For organizations: filled navy button so it stands apart from the plain-text menu */}
          <li className="ml-2">
            <Link
              href="/opportunities/post"
              className="whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover"
            >
              Partner with KSA
            </Link>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-border lg:hidden"
        >
          <span className="text-lg">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <ul className="container-page flex flex-col py-2">
            {categories.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium hover:bg-surface-2 ${
                    isActive(c.href) ? "text-primary" : ""
                  }`}
                >
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-lg ${
                      c.tone === "accent"
                        ? "bg-accent-soft text-accent"
                        : "bg-primary-soft text-primary"
                    }`}
                  >
                    <Icon name={c.icon} className="h-4 w-4" />
                  </span>
                  <span>{c.label}</span>
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-border pt-3">
              <Link
                href="/opportunities/post"
                onClick={() => setOpen(false)}
                className="block rounded-lg bg-accent px-3 py-3 text-center text-sm font-semibold text-white"
              >
                Partner with KSA
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}