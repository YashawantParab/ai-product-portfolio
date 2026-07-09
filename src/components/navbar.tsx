"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/icons";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/product-approach", label: "Product Approach" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/85 backdrop-blur-md pt-[env(safe-area-inset-top)]">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 sm:gap-2.5"
          onClick={() => setOpen(false)}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white/5 text-xs font-semibold tracking-tight text-white">
            YP
          </span>
          <span className="flex min-w-0 flex-col justify-center leading-tight">
            <span className="truncate text-sm font-semibold tracking-tight text-white">
              Yashawant Parab
            </span>
            <span className="truncate font-mono text-[0.6rem] uppercase tracking-wide text-slate-500 md:hidden">
              Senior PM &middot; AI Product Strategy
            </span>
            <span className="hidden truncate font-mono text-[0.65rem] uppercase tracking-wide text-slate-500 md:block">
              Senior Product Manager &middot; AI Product Strategy
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-white"
                    : "text-slate-400 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2.5 flex size-11 shrink-0 items-center justify-center text-slate-300 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="fixed inset-x-0 bottom-0 top-16 z-40 bg-black/60 md:hidden"
          />
          <div className="fixed inset-x-0 top-16 z-40 max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-navy px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-2xl shadow-black/40 sm:px-6 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center rounded-lg px-3 text-base font-medium",
                    pathname.startsWith(link.href)
                      ? "bg-white/5 text-white"
                      : "text-slate-300",
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <div className="my-2 border-t border-white/10" />

              <a
                href="https://github.com/YashawantParab"
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-base font-medium text-slate-300"
              >
                <GithubIcon className="size-4.5 shrink-0" />
                View GitHub Profile
              </a>
              <a
                href="mailto:yashawant.parab07@gmail.com"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-base font-medium text-slate-300"
              >
                <Mail className="size-4.5 shrink-0" />
                Email / Contact Me
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
