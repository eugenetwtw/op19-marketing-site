"use client";

import { useState } from "react";
import { book, navItems } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(53,102,179,0.12)] bg-[rgba(246,241,231,0.92)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="min-w-0">
          <p className="font-serif text-base font-semibold tracking-wide text-brand-ink sm:text-lg">
            {book.shortTitle}
          </p>
          <p className="truncate text-xs text-ink-soft">
            {book.author}　{book.authorEn}
          </p>
        </a>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="頁內導覽">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-soft transition hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-full border border-brand/30 px-3 py-1.5 text-sm text-brand lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "關閉" : "目錄"}
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-[rgba(53,102,179,0.12)] px-4 py-3 lg:hidden"
          aria-label="行動版導覽"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-2 text-sm text-ink hover:bg-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
